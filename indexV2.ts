import ollama from 'ollama'

const response = await ollama.chat({
    model: 'llama3.2-vision',
    messages: [{
        role: 'user',
        content: `
      Analyze the image and return a JSON object with the following fields:

      1. "license_plate": the vehicle's license plate number (string).
      2. "make": the vehicle's make or model (string).
      3. "color": the color of the vehicle (string).
      4. "speed": the speed of the vehicle (string).
      5. "limit_speed": the speed limit of the area (string).
      6. "date": the date of the image capture (string).
      7. "hour": the hour of the image capture (string).
      8. "location": the location of the image capture (string).
      9. "top_text": all visible text found in the **upper portion of the image**, extracted using OCR. If possible, only include lines in the top 1/4 of the image. Assume the image is divided into four horizontal parts. Only extract OCR text from the top 25%.


      ⚠️ Constraints:
      - Your entire response must be only a valid JSON object.
      - Do NOT include any explanation, markdown, or extra text.
      - Use 'null' if a field is not found.

      Example format:
      {
        "license_plate": "ABC123",
        "make": "Toyota Corolla",
        "color": "White",
        "speed": "76 km/h",
        "limit_speed": "60 km/h",
        "date": "2025-07-24",
        "hour": "14:30",
        "location": "Calle Falsa 123",
        "top_text": "Velocidad: 76 km/h | Límite: 60 km/h | Fecha: 2025-07-24"
      }
    `.trim(),
        images: ['test1.jpg'],
    }]
})

console.log(response.message.content)