import ollama from 'ollama';
import { z } from 'zod';

const imageName = ['test.jpg']; // Asegúrate que la imagen esté bien ubicada

const prompt = 
"Convert the provided image into json format. Ensure that all content from the page is included, such as headers, footers, subtexts, images (with alt text if possible), tables, and any other elements.\n\n  Requirements:\n  - Output Only json: Return solely the json content without any additional explanations or comments.\n  - No Delimiters: Do not use code fences or delimiters like ```json.\n  - Complete Content: Do not omit any part of the page, including headers, footers, and subtext.\n Includes the license plate, color and make in the json object ";

// Prompt con instrucción para detectar si hay texto arriba o no
/*const prompt = `
You are analyzing a traffic violation image. Extract the following information and return it as a single valid JSON object. 

Fields:
- license_plate: string or null
- make: string or null
- color: string or null
- speed: string or null
- limit_speed: string or null
- date: string or null
- hour: string or null
- location: string or null
- top_text: string or null (text visible in the top 25% of the image and white background)

Rules:
- If top_text is missing or is null or not clearly visible, assume the image is invalid.
- Do NOT describe the image.
- Do NOT use markdown (e.g. \`\`\`json).
- Do NOT add any explanations or text. Return ONLY a raw JSON object.

If image is invalid, your response must be:

{
  "discard": true,
  "reason": "Top text not found"
}

Otherwise, include the extracted fields and set "discard": false.

`.trim();
*/
async function run() {
  for (const image of imageName) {
    await processImage(image);
  }
}

async function processImage(image:string) {
console.log('📤 Sending image to Ollama...');

  const res = await ollama.chat({
    model: 'llama3.2-vision',//cambiar modelo 
    messages: [
      {
        role: 'user',
        content: prompt,
        images: [image],
      }
    ],options: {
      temperature: 0, // Cambiar a true si quieres recibir la respuesta en tiempo real
    }
  });

  const raw = res.message.content;

  // Extraer solo el JSON de la respuesta
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) {
    console.error('❌ No JSON found in response.');
    console.log('Raw output:', raw);
    return;
  }

  let data: any;
  try {
    data = JSON.parse(match[0]);
  } catch (err) {
    console.error('❌ Failed to parse JSON:', err);
    console.log('Raw match:', match[0]);
    return;
  }

  // Validar la estructura esperada
  const fullSchema = z.union([
    z.object({
      license_plate: z.string().nullable().describe('License plate number'),
      make: z.string().nullable(),
      color: z.string().nullable(),
      speed: z.string().nullable(),
      limit_speed: z.string().nullable(),
      date: z.string().nullable(),
      hour: z.string().nullable(),
      location: z.string().nullable(),
      top_text: z.string().nullable(),
      discard: z.literal(false),
    }),
    z.object({
      discard: z.literal(true),
      reason: z.string(),
    })
  ]);

  try {
    const result = fullSchema.parse(data);
   // console.log('✅ Parsed result:', result);

    if (result.discard) {
      console.log('📛 Image should be discarded:', result);
    } else {
      console.log('📋 Valid image data:', result);
    }
  } catch (err) {
    console.error('❌ Validation failed:', err);
    console.log('Raw JSON:', data);
  }
 
}

run().catch(console.error);
