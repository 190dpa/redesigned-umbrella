const { Client, GatewayIntentBits, Partials } = require("discord.js");

class MainClient extends Client {
    constructor() {
        super({
            shards: "auto",
            allowedMentions: { parse: ["users", "roles"] },
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMembers,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.GuildVoiceStates,
                GatewayIntentBits.MessageContent,
                GatewayIntentBits.GuildMessageReactions,
                GatewayIntentBits.GuildPresences
            ],
            partials: [Partials.Channel, Partials.Message]
        });

        process.on('unhandledRejection', error => this.handleError(error));
        process.on('uncaughtException', error => this.handleError(error));

        // Prioriza o token da variável de ambiente (para produção/Render)
        // e usa arquivos locais como fallback (para desenvolvimento)
        this.token = process.env.DISCORD_TOKEN;
        if (!this.token) {
            console.log("Token não encontrado em variáveis de ambiente. Tentando carregar de arquivos locais...");
            try {
                const deployConfig = require('../../deploy.json');
                this.token = deployConfig.token;
            } catch (e) {
                try {
                    const localConfig = require('../config.json');
                    this.token = localConfig.token;
                } catch (e2) {
                    console.error("Não foi possível carregar o token de 'deploy.json' ou 'config.json'.");
                    // Encerra o processo se nenhum token for encontrado.
                    process.exit(1);
                }
            }
        }

        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
    }

    async connect() {
        try {
            return await super.login(this.token);
        } catch (error) {
            this.handleError(error);
            // stop bot 
           // this.scheduleReconnect();
        }
    }

    handleError(error) {
        console.log(error)
        console.log(`\x1b[31m[ERRO START]\x1b[0m Ocorreu um erro inesperado: ${error.message}`);
    }

    // scheduleReconnect() {
    //     console.log(`\x1b[31m[ERRO]\x1b[0m Token inválido, estamos recorrentemente tentando reconectar`);
    //     setTimeout(() => this.connect(), 30000);
    // }
}

// Exporta a classe para uso em outro lugar
module.exports = MainClient;
