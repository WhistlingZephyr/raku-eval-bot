import { Client, Events, GatewayIntentBits } from "discord.js";
import tio from 'tio.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
});

client.on(Events.MessageCreate, async (message) => {
  try {
    if (message.content.startsWith("m")) {
      const code = message.content.match(
        /^m:\s*(?:```(?:\S*\n)?(.+?)```|`(.+?)`|(.+))$/s,
      )
        ?.slice(1, 4).find(Boolean);
      if (code) {
        const { output } = await tio(code, {
          language: "perl6",
          timeout: 10_000,
        })
        await message.reply(`\`\`\`${output}\`\`\``);
      }
    }
  } catch (error) {
    console.error(error);
  }
});

client.login(process.env.DISCORD_TOKEN);
