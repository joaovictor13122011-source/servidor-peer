const { PeerServer } = require('peer');
const server = PeerServer({
    port: process.env.PORT || 9000,
    path: '/bonito',
    proxied: true
});
console.log("Servidor Peer rodando!");
