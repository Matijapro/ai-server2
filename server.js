const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Configuration, OpenAIApi } = require("openai");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// -------------------- OVDJE STAVLJAMO API KEY --------------------
const configuration = new Configuration({
  apiKey: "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",
});
const openai = new OpenAIApi(configuration);
// ------------------------------------------------------------------

app.get("/", (req, res) => {
  res.send("✅ AI server je aktivan!");
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await openai.createChatCompletion({
      model: "gpt-3.5-turbo", // Ako koristiš GPT-4, promijeni ovdje
      messages: [{ role: "user", content: message }],
    });

    res.json({
      response: response.data.choices[0].message.content,
    });
  } catch (error) {
    console.error("Greška:", error.response ? error.response.data : error.message);
    res.status(500).json({ error: "Nešto je pošlo po zlu." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ AI server pokrenut na portu ${port}`);
});
