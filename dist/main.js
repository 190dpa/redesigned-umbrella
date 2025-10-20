

let deploy = require('../deploy.json');
console.log(`\x1b[31m[Version BOT]\x1b[0m Versão atual do BOT: ${deploy.version || 'Não identificado!'}`);


const { AtivarIntents } = require("./FunctionsAll/PermissionAPI/StartIntents.js");
AtivarIntents()


const loadSlashCommands = require("./util/SlashHandler.js");
const loadEvents = require("./util/EventsHandler.js");
const MainClient = require("./util/client.js");
const { Collection } = require("discord.js");

const client = new MainClient();

// É crucial que a coleção de comandos seja inicializada ANTES de ser usada pelo SlashHandler.
client.slashCommands = new Collection();

// Usamos uma função async para poder usar 'await' e garantir a ordem correta de execução.
async function startBot() {
    // Carrega os manipuladores de eventos e comandos.
    // Isso apenas anexa os listeners e prepara os comandos, não executa nada que precise de login.
    loadEvents.run(client);
    loadSlashCommands.run(client);

    // Conecta o cliente e ESPERA a conexão ser bem-sucedida antes de continuar.
    await client.connect();
}

startBot();
client.on('ready', async (client) => {
    console.log(`\x1b[36m[INFO]\x1b[0m ${client.user.tag} has started - Serving ${client.guilds.cache.size} servers - Accessing ${client.channels.cache.size} channels - Tracking ${client.guilds.cache.reduce((a, b) => a + b.memberCount, 0)} users!`);

})


client.on("guildCreate", (guild) => {
    if (client.guilds.cache.size > 1) {
        guild.leave();
    }
});

process.on("unhandledRejection", (reason, promise) => {
    console.log(`🚫 Erro Detectado:\n\n` + reason, promise);
});
process.on("uncaughtException", (error, origin) => {
    console.log(`🚫 Erro Detectado:\n\n` + error, origin);
});
process.on("uncaughtExceptionMonitor", (error, origin) => {
    console.log(`🚫 Erro Detectado:\n\n` + error, origin);
});
