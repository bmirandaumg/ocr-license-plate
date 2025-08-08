import ollama from 'ollama'

const response = await ollama.chat({
    model: 'llama3.2-vision',
    messages: [{
        role: 'user',
        content: `
      You are an API. Your output must be a valid JSON object and nothing else.
      From the image, extract the following fields:
        - license_plate
        - make
        - color
        - speed_limit
        - vehicle_speed
        - datetime
        - location

      ⚠️ Important:
      - Your response must contain only valid JSON. No markdown, no explanation.
      - Use null if any field is not detectable.
      - Format datetime in ISO 8601 (e.g., "2025-07-25T14:35:00Z").

      Return just the JSON.
    `.trim(),
        images: ['test.jpg'],
    }]
})

console.log(response.message.content)
