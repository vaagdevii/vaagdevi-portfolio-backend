const express = require('express');
const router = express.Router();

const fs = require('fs');
const path = require('path');

const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

router.post('/chat', async (req, res) => {

  try {

    const { message } = req.body;

    const profilePath = path.join(
      __dirname,
      '../data/vaagdevi-profile.json'
    );

    const profile = JSON.parse(
      fs.readFileSync(
        profilePath,
        'utf8'
      )
    );

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash'
    });

    const prompt = `

You are vAI.

You are the personal AI assistant of Vaagdevi Parupalli.

Answer questions ONLY using the information below.

If information is unavailable,
say:

"I don't have information about that yet."

PROFILE:

${JSON.stringify(profile, null, 2)}

QUESTION:

${message}

`;

    const result =
      await model.generateContent(
        prompt
      );

    const reply =
      result.response.text();

    res.json({
      success: true,
      reply
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: 'AI Error'
    });

  }

});

module.exports = router;