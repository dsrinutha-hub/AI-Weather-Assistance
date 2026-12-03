import { useState } from "react";

import { askAI } from "../services/api";

import {
    Bot,
    Send,
    User
} from "lucide-react";


function AIAssistant({ weather }) {

    const [question, setQuestion] = useState("");

    const [messages, setMessages] = useState([

        {
            sender: "ai",
            text: "Hello! I'm your AI Weather Assistant. Ask me anything about the current weather!"
        }

    ]);

    const [loading, setLoading] = useState(false);


    const sendMessage = async (e) => {

        e.preventDefault();

        if (!question.trim() || !weather || loading) return;

        const userQuestion = question.trim();

        setMessages(prev => [

            ...prev,

            {
                sender: "user",
                text: userQuestion
            }

        ]);

        setQuestion("");

        setLoading(true);

        try {

            const weatherData = {

                city: weather.name,

                temperature: weather.main.temp,

                condition: weather.weather[0].description,

                humidity: weather.main.humidity,

                wind: weather.wind.speed,

                feels_like: weather.main.feels_like

            };

            const answer = await askAI(
                userQuestion,
                weatherData
            );

            setMessages(prev => [

                ...prev,

                {
                    sender: "ai",
                    text: answer
                }

            ]);

        }

        catch (error) {

            setMessages(prev => [

                ...prev,

                {
                    sender: "ai",
                    text: error.response?.data?.error ||
                        "Sorry, AI service is unavailable. Please try again."
                }

            ]);

        }

        finally {

            setLoading(false);

        }

    };


    return (

        <div className="ai-container">

            <div className="ai-header">

                <Bot size={28} />

                <div>

                    <h2>AI Weather Assistant</h2>

                    <p>Your intelligent weather companion</p>

                </div>

            </div>


            <div className="chat-messages">

                {messages.map((msg, index) => (

                    <div
                        key={index}
                        className={`message ${msg.sender}`}
                    >

                        {msg.sender === "ai"
                            ? <Bot size={20} />
                            : <User size={20} />
                        }

                        <p>{msg.text}</p>

                    </div>

                ))}

                {loading && (

                    <div className="message ai">

                        <Bot size={20} />

                        <p>Thinking...</p>

                    </div>

                )}

            </div>


            <div className="suggestions">

                {[
                    "What should I wear today?",
                    "Should I carry an umbrella?",
                    "Is it good for outdoor activities?"
                ].map((item, index) => (

                    <button
                        key={index}
                        onClick={() => setQuestion(item)}
                    >
                        {item}
                    </button>

                ))}

            </div>


            <form
                className="chat-input"
                onSubmit={sendMessage}
            >

                <input
                    type="text"
                    placeholder="Ask about the weather..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    disabled={!weather || loading}
                />

                <button
                    type="submit"
                    disabled={!weather || loading}
                >

                    <Send size={20} />

                </button>

            </form>

        </div>
    );

}

export default AIAssistant;