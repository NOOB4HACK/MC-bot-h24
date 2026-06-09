const mineflayer = require('mineflayer');

const config = {
  host: 'ChaoSMPs2.aternos.me', 
  port: 41288,                  
  username: 'BotH24_Chao',      
  version: '1.21.11',           
  auth: 'offline'               
};

let bot;

function startBot() {
  console.log("Tentative de connexion du bot sur ChaoSMPs2...");
  bot = mineflayer.createBot(config);

  // Dès que le bot apparaît ou réapparaît dans le monde
  bot.on('spawn', () => {
    console.log('Le bot est connecté au serveur avec succès (Sans mouvement AFK) !');
  });

  // Détection de la mort du bot et Respawn Auto
  bot.on('death', () => {
    console.log("[ATTENTION] Le bot est mort ! Tentative de respawn automatique...");
    bot.respawn(); 
  });

  // Gestion des erreurs
  bot.on('error', (err) => {
    console.log('Erreur détectée :', err.message);
  });

  // Événement de déconnexion (Exclusion AFK, Reboot serveur, Kick...)
  bot.on('end', (reason) => {
    console.log(`Le bot s'est déconnecté. Raison : ${reason}`);
    
    // Attendre 10 secondes avant de tenter une reconnexion automatique
    console.log("Exclusion ou déconnexion détectée. Reconnexion automatique dans 10 secondes...");
    setTimeout(() => {
      startBot(); // Relance la fonction de connexion
    }, 10000);
  });
}

// Lancement initial du bot
startBot();
