// src/services/websocket.js
const connectWebSocket = () => {
    const socket = new WebSocket('ws://localhost:8000');
    return socket;
  };
  
  export default connectWebSocket;