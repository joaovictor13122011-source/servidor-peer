const { PeerServer } = require('peer');

const port = process.env.PORT || 443;

const peerServer = PeerServer({ 
    port: port, 
    path: '/',
    proxied: true // IMPORTANTE: Permite que o Render gerencie o tráfego seguro (WSS/HTTPS) corretamente
});

// Logs úteis para você ver no painel do Render se seu amigo está conseguindo conectar
peerServer.on('connection', (client) => {
    console.log(`[PeerJS] Novo jogador conectado com ID: ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
    console.log(`[PeerJS] Jogador desconectado: ${client.getId()}`);
});

console.log(`Servidor PeerJS iniciado na porta: ${port}`);
