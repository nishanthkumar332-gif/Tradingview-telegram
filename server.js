const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());

app.post("/", async (req, res) => {
  const message = JSON.stringify(req.body, null, 2);

  const botToken = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;

  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

  await axios.post(url, {
    chat_id: chatId,
    text: message,
  });

  res.send("OK");
});

app.listen(3000, () => console.log("Server running"));
