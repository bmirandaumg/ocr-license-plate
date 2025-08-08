import ollama from 'ollama';

const response = await ollama.chat({
  model: 'llama3.2-vision',
  messages: [
    {
      role: 'user',
      content: `
You will be shown a traffic violation image that may contain a vehicle, a license plate, and some overlaid text. Analyze the image and return a valid JSON object with the following fields:

1. "license_plate": the license plate number (string). Only include this if clearly visible and readable.
2. "make": the vehicle's brand or model (string), e.g. "Toyota Corolla". Use 'null' if uncertain.
3. "color": the color of the vehicle (string), e.g. "Red", "White", etc.
4. "speed": the speed of the vehicle as shown in the image (string), e.g. "85 km/h". If not visible, use 'null'.
5. "limit_speed": the posted speed limit (string), e.g. "70 km/h". If not shown, use 'null'.
6. "date": the date of the capture (string), e.g. "2024-05-04". Format as DD/MM/YYYY if shown.
7. "hour": the time of the capture (string), e.g. "08:01:45".
8. "location": the location as written in the image, often prefixed with "Loc:" (string).
9. "top_text": all visible text found in the top 25% of the image (string). Combine multiple lines into one string if needed.

⚠️ Important instructions:
- The entire response MUST be a valid JSON object and nothing else.
- Do NOT include any additional text, explanation, markdown, headers, or formatting.
- If a field is not visible or unclear, return 'null' for that field.
- You are not allowed to guess. Only use information that is clearly shown in the image.
- Do not hallucinate brands or data. If the vehicle model is not visible, use "null".

✅ Example output:
{
  "license_plate": "ABC123",
  "make": "Toyota Corolla",
  "color": "White",
  "speed": "85 km/h",
  "limit_speed": "70 km/h",
  "date": "05/04/2024",
  "hour": "08:01:45",
  "location": "Columpio_V_H_Oriente_Z_15",
  "top_text": "Loc: Columpio_V_H_Oriente_Z_15 Velocidad: -85 km/h Límite: 70 km/h"
}
`.trim(),
      images: ['test1.jpg'],
    }
  ]
})

console.log(response.message.content)
