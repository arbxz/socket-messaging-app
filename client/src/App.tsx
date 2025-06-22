import { useEffect, useState } from 'react';
import './App.css'
import io from 'socket.io-client'

const socket = io('http://localhost:3001');

function App() {
  const [room, setRoom] = useState('');
  const [message, setMessage] = useState('');
  const [messageReceived, setMessageReceived] = useState("");
  
  const joinRoom = () => {
    if (room !== '') {
      socket.emit('join_room', room);
    }
  }

  const sendMessage = () => {
    socket.emit('send_message', {message, room});
  }

  useEffect(() => {
    socket.on('receive_message', (data) => {
      setMessageReceived(data.message);
    });

  }, [socket]);
  
  return (
    <>
      <div className='app'>
        <div>
          <h1>Socket.io Chat</h1>
          <input placeholder='Room ID' onChange={
            (e) => setRoom(e.target.value)
          } />
          <button onClick={joinRoom}>Join Room</button>
        </div>
          <input placeholder='Enter your message' onChange={
            (e) => setMessage(e.target.value)
          } />
          <button onClick={sendMessage}>send message</button>
          <h3>Messsage received</h3>
          <h4>{messageReceived}</h4>
      </div>
    </>
  )
}

export default App
