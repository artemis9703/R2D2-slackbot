require("dotenv").config();

const axios = require("axios");

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/r2d2-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `\ beep!\nlatency: ${latency}ms` });
});

app.command("/r2d2-fact", async({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://uselessfacts.jsph.pl/api/v2/facts/random");
    await respond({
      text: `${response.data.text}`
    });
  } catch(err) {
    await respond({ text: "random fact unavailable" });
  }
});

app.command("/r2d2-help", async({ ack, respond }) => {
    await ack();
    await respond({
        text:
    `available operations:
    /r2d2-help - enables this menu
    /r2d2-ping - check ping latency
    /r2d2-fact - r2d2 will tell you a random fact`
    });
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();