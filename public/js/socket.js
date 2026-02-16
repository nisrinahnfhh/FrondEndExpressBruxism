// Simple Native WebSocket or Socket.io Client
// Asumsi backend menggunakan socket.io di port 3001
const socketUrl = 'ws://localhost:3001'; 
// Jika pakai socket.io-client library, gunakan: io('http://localhost:3001')

console.log('Connecting to WebSocket at ' + socketUrl);

const socket = new WebSocket(socketUrl);

socket.onopen = () => {
    console.log('Websocket Connected');
};

socket.onmessage = (event) => {
    console.log('Message from server:', event.data);
    // Logic untuk update UI realtime (misal ada pasien baru daftar)
    // alert('New Data Received');
};