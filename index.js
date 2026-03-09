//latest version code open ai+node
// const express = require('express');
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const OpenAI = require('openai');

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());



// app.post('/api/code/explain', async (req, res) => {
//   const { user_name, code_text, language } = req.body;
//   try {
//     const prompt = `Explain this ${language} code in simple terms for beginners, line by line:\n\n${code_text}`;
//     const response = await openai.chat.completions.create({
//       model: 'gpt-4o-mini',
//       messages: [{ role: 'user', content: prompt }]
//     });
//     res.json({ explanation: response.choices[0].message.content });
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// app.listen(3000, () => console.log('Backend running on port 3000'));


const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
//app.use(cors());
app.use(cors({
  origin: 'http://localhost:4200',  // your Angular app
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(bodyParser.json());

require("dotenv").config();

const apiKey = process.env.OPENAI_API_KEY;
app.get('/api/code/explain', (req, res) => {
  res.send('API is working. Use POST method.');
});

app.post('/api/code/explain', async (req, res) => {
  const { code_text, language } = req.body;
  console.log(req.body);

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content: `Explain this ${language} code in simple terms for beginners, line by line:\n\n${code_text}`
          }
        ],
        temperature: 0.2
      })
    });

    const data = await response.json();
    res.json({ explanation: data.choices[0].message.content });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('✅ Backend running on port 3000');
});
