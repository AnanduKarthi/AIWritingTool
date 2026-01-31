const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const analysisRoute = require("./routes/analys");
const grammarCheckerRoute = require("./routes/grammerChecker");
const spellCheckerRoute = require("./routes/spellChecker");

const app = express();
const PORT = process.env.PORT || 8000;

// https://api.openai.com/v1/chat/completions

//middleware
app.use(cors());
app.use(express.json());

//routes
app.use("/api/analysis", analysisRoute);
app.use("/api/grammarChecker", grammarCheckerRoute);
app.use("/api/spellChecker", spellCheckerRoute);

app.get("/", (req, res) => {
  res.send("Hello from the server!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port : ${PORT}`);
});
