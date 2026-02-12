const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "leaderboard") {
    await interaction.reply(
      "🏆 **Weekly Leaderboard**\n\n" +
      "🥇 John — $59,000\n" +
      "🥈 Kyla — $28,000\n" +
      "🥉 Sam — $12,500\n\n" +
      "📊 Team Total: $99,500"
    );
  }
});

client.login(process.env.BOT_TOKEN);
