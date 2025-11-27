
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Configuration, OpenAIApi } = require('openai');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3001;

if (!process.env.OPENAI_API_KEY) {
  console.warn('OPENAI_API_KEY not set — requests to OpenAI will fail until you set it in server/.env');
}

const configuration = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
const openai = new OpenAIApi(configuration);

// Basic chat endpoint — expects { messages: [{role: 'user'|'system'|'assistant', content: '...'}] }
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages array required' });
    }

    const response = await openai.createChatCompletion({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 800
    });

    const assistant = response.data.choices?.[0]?.message || { role: 'assistant', content: 'No response' };
    res.json({ assistant });
  } catch (err) {
    console.error(err?.response?.data || err.message || err);
    res.status(500).json({ error: 'OpenAI request failed', detail: err?.message || err });
  }
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
