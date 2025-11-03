const express = require('express');
const OpenAI = require('openai');
const path = require('path');

const app = express();
const port = 3000;

// Initialize OpenAI with the provided API key
const openai = new OpenAI({
  apiKey: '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',
});

// Middleware to parse JSON
app.use(express.json());
app.use(express.static('public'));

// Chat endpoint
app.post('/chat', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: userMessage }],
    });

    const botMessage = completion.choices[0].message.content;
    res.json({ message: botMessage });
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    res.status(500).json({ error: 'Failed to get response from AI' });
  }
});

app.listen(port, () => {
  console.log(`Chatbot server running at http://localhost:${port}`);
});
