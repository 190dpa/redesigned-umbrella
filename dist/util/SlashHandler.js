const fs = require('fs');
const path = require('path');

module.exports = {
    run: (client) => {
        const slashsArray = [];
        const commandsPath = path.join(__dirname, '../commands');
        const commandFolders = fs.readdirSync(commandsPath);

        for (const folder of commandFolders) {
            const folderPath = path.join(commandsPath, folder);
            const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));
            for (const file of commandFiles) {
                const command = require(path.join(folderPath, file));
                if (command.name) {
                    client.slashCommands.set(command.name, command);
                    slashsArray.push(command);
                }
            }
        }

        client.on("ready", async () => {
            try {
                await client.application.commands.set(slashsArray);
                console.log(`\x1b[36m[Slash Commands]\x1b[0m Commands loaded successfully!`);
            } catch (error) {
                console.error(`\x1b[31m[Slash Commands Error]\x1b[0m Failed to register application commands:`, error);
            }
        })
    }
};
