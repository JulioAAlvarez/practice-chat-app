import {useState} from 'react';
import Message from '/.components/Message'
// import '/App.css
// Message component - receives a "text" prop and displays it

const Message = ({ text }: { text: string }) => {
    return <p>{text}</p>;
};

const messages = [
    "Argentina","Bolivia","Colombia"
]''

const App = () => {
    // Array of message strings
    const messages = [
    "Argentina","Bolivia","Colombia"
    ];

    const [ importValue, setTemplate];

    const sendMessage = () => {
        if (inputValue.trim() !== "") {
            setMessage({...messages, inputValue});
            setInputValue({""});
        }
    };




    return (
        <>
            <h1>Chatroom!</h1>

            {/* Loop through messages and render a Message component for each */}
            {messages.map((text, index) => (
                <Message key={index} text={text} />
            ))}

            <p>Hello World!</p>
            <p>This is a test message.</p>

            <input />
            <button>Send</button>
        </>
    );
};

export default App;