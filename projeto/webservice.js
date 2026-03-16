const http = require('http');

const server = http.createServer((req, res) => {

    // Permitir CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/mensagem') {
        const resposta = {
            mensagem: "Bem-vindo ao servidor Node.js"
        };

        res.end(JSON.stringify(resposta));
    }

    else if (req.url === '/hora') {
        const agora = new Date();

        const hora = agora.toLocaleTimeString();

        const resposta = {
            hora: hora
        };

        res.end(JSON.stringify(resposta));
    }

    // EXTRA (opcional)
    else if (req.url === '/data') {
        const hoje = new Date();

        const data = hoje.toLocaleDateString();

        const resposta = {
            data: data
        };

        res.end(JSON.stringify(resposta));
    }

    else {
        res.end(JSON.stringify({erro: "Rota não encontrada"}));
    }

});

server.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});