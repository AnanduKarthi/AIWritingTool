const express = require("express");

const axios = require("axios");

const grammarChecker = express.Router();

// Sample route for grammarChecker
grammarChecker.post("/", async (req, res) => {
  const { text } = req.body;
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a helpful assistant that check and correct grammar errors in the following text . only return the corrected text.no need any additional text or comment or context`,
          },
          {
            role: "user",
            content: text,
          },
        ],
        max_tokens: 150,
        n: 1,
        stop: null,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      },
    );
    console.log("Analysis Response:", response.data);
    const rephraseSentence = response.data.choices[0].message.content;
    res.status(200).json(rephraseSentence || []);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error });
  }
});

module.exports = grammarChecker;
