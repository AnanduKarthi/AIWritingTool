const express = require("express");
const axios = require("axios");

const analysisRoute = express.Router();

// Sample route for analysis
analysisRoute.post("/", async (req, res) => {
  const { sentence } = req.body;
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a helpful assistant that rephrase sentence.only return the rephrased sentence .$no need any additional text or comment or context`,
          },
          {
            role: "user",
            content: sentence,
          },
        ],
        max_tokens: 150,
        n: 3,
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
    const analyses = response.data.choices.map(
      (choice) => choice.message.content,
    );
    res.status(200).json(analyses || []);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error });
  }
});

module.exports = analysisRoute;
