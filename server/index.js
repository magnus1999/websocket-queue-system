const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8003 });

const queue = [];

let currentNumber = generateRandomNumber();

function generateRandomNumber() {
    return Math.floor(Math.random() * 1001); 
}

function broadcast(data) {
    const msg = JSON.stringify(data);
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(msg);
        }
    });
}

function sendCurrentNumber() {
    broadcast({ type: 'currentNumber', number: currentNumber });
}

function sendQueueUpdate() {
    const next = queue.length > 0 ? queue[0] : null;
    
    
    broadcast({ 
        type: 'queueUpdate',
        length: queue.length, 
        nextTicket: next,
    });
}


wss.on("connection", (ws) => {
    ws.send(JSON.stringify({
        type: "currentNumber",
        number: currentNumber
    }));
    ws.send(JSON.stringify({
        type: "queueUpdate",
        length: queue.length,
        nextTicket: queue.length > 0 ? queue[0] : null
    }));

    ws.on("message", (data) => {
        const msg = JSON.parse(data);

        if (msg.type === "takeNumber") {
            if (msg.number !== currentNumber) return;

            const ticket = {
                ticketNumber: currentNumber,
                createdAt: new Date().toISOString()
            };

            queue.push(ticket);

            ws.send(JSON.stringify({
                type: "numberTaken",
                ticket: ticket,
                position: queue.length
            }));

            currentNumber = generateRandomNumber();

            sendCurrentNumber();
            sendQueueUpdate();
        }

        if (msg.type === "callNext") {
            const removed = queue.shift() || null;

            broadcast({
                type: "nextCalled",
                ticket: removed
            });

            sendQueueUpdate();
        }
    });
});