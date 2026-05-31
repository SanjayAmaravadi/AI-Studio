import React, { useState } from "react";

function Chat(){
    const [prompt, setPrompt] = useState('');
    const [chatResponse, setChatResponse] = useState('');

    const askAI = async () => {
        try{
            const response = await fetch(`http://localhost:8080/ask-ai?prompt=${encodeURIComponent(prompt)}`);
            const data = await response.text();
            setChatResponse(data);
        } catch(error) {
            console.error("Error generation image : ",error);
        }
    };

    return (
        <div className="">
            <h2>Talk to AI</h2>
            <input 
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)} 
                placeholder="Enter a prompt"
            />
            <button onClick={askAI}>Ask AI</button>
            <div className="output">
                <p>{chatResponse}</p>
            </div>
        </div>
    );
}

export default Chat;