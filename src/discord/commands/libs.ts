import { createCommand } from "#base";
import { ApplicationCommandType } from "discord.js";

createCommand({
    name: "libs",
    description: "Veja uma lista de libs populares",
    type: ApplicationCommandType.ChatInput,
    async run(interaction) {
        await interaction.reply("Hello world");
    },
});