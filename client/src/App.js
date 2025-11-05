import "./App.css";
import io from "socket.io-client";
import { useEffect, useState } from "react";

const socket = io.connect("http://localhost:3001");

function App() {
  //Room State
  const [room, setRoom] = useState("");

  // Messages States
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // const [messageReceived, setMessageReceived] = useState("");

  const joinRoom = () => {
    if (room !== "") {
      socket.emit("join_room", room);
      alert(`Joined room: ${room}`);
    }
  };

  const sendMessage = () => {
    setMessages((prevMessages) => [...prevMessages, message]);
    // socket.emit("send_message", { message });
    socket.emit("send_message", { message, room });
  };

  useEffect(() => {
    // Attach a stable handler and clean it up on unmount to avoid
    // duplicate listeners and to satisfy the eslint rule about
    // unnecessary dependencies.
    const handler = (data) => {
      // setMessageReceived(data.message);
      setMessages((prevMessages) => [...prevMessages, data.message]);
    };

    socket.on("receive_message", handler);

    return () => {
      // Remove the specific handler when the component unmounts
      // to prevent memory leaks / duplicate events.
      socket.off("receive_message", handler);
    };
  }, []);
  return (
    <div className="App">
      <input
        placeholder="Room Number..."
        onChange={(event) => {
          setRoom(event.target.value);
        }}
      />
      <button onClick={joinRoom}> Join Room</button>
      <input
        placeholder="Message..."
        onChange={(event) => {
          setMessage(event.target.value);
        }}
      />
      <button onClick={sendMessage}> Send Message</button>
      <h1> Message:</h1>
      {/* {messageReceived} */}

      <div>
        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>
    </div>
  );
}

export default App;
