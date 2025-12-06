const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

// Crear cliente del bot
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Evento cuando el bot se conecta
client.once('ready', () => {
    console.log(`Bot conectado como ${client.user.tag}`);
});

// Evento cuando alguien envía un mensaje
client.on('messageCreate', (message) => {
    if (message.author.bot) return;

    if (message.content === "hola") {
        message.reply("¡Hola! ¿Cómo estás?");
    }
});

// Iniciar sesión con TOKEN
client.login(process.env.TOKEN);
