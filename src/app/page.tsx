'use client';
import { useState } from 'react';
import './sass/main.css';

export default function Home() {

  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [responseClass, setResponseClass] = useState(''); 

  const handleChat = async () => {
    setLoading(true);
    setResponse("")
    setResponseClass('response')

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      })

      const data = await res.json();
      if (res.ok) {
        setResponse(data.response);
      } else {
        setResponse(data.error || "An error occurred while processing your request.");
      }
        
  }catch (error) {
      console.error("Error:", error);
      setResponse("An error occurred while processing your request.");
    } finally {
      setLoading(false);
    }
    };


  return (
    <div className="Home">
      <h1>Get started with chatbot next-js and ai</h1>
      <div className="">
        <textarea 
          className="input-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)} // if you just provide (e) => (e.target.value) it will not work as theres no state to update
          placeholder="Type your message here..."
          rows={10}
        />
      </div>
      <div >
        <button 
        onClick={handleChat}
        >{loading ? "Loading...": "Chat" }</button>
      </div>
      <div className={`${responseClass}`}>
        {response}
      </div>

    </div>
  );
}
