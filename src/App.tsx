// AI Disclosure: This code was developed with assistance from DeepSeek (Des)
// Role: Planning, code structure review, and debugging support.

import { useState } from "react"
import { Message } from "./components/Messages";

const App = () => {
    // This is an array of strings (NOT a function)
    const messages = ["Argentina", "Bolivia", "Colombia"];
    const [inputValue, setInputValue] = useState("") // New

    return (
        <>
            <h1>Welcome to the Backrooms!</h1>  {/* Chnaged name */}

            {/* Loop through messages and render a Message component for each */}
            {messages.map((text, index) => (
                <Message key={index} text={text} />
            ))}

            <p>Hello World!</p>
            <p>This is a test message.</p>

            <input
                value={inputValue} // New
                onChange={(e) => setinputvalue(e.target.value) }  // New
                placeholder="Type a message..." // New
            />
        
            <button>Send</button>
        </>
    );
};

export default App;