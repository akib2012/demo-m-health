import React, { useState, useRef, useEffect } from "react";

const Livechat = () => {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        { id: 1, text: "Hey there! 👋 I’m your mental health companion.", sender: "bot" },
        { id: 2, text: "Let’s talk about how you’re feeling today. 😊", sender: "bot" },
    ]);

    const [step, setStep] = useState(0);
    const chatRef = useRef(null);

    // ✅ List of mental health questions & answers
    const qaList = [
        {
            q: "How are you feeling right now?",
            a: "Thanks for sharing. Remember, every emotion is valid — whether it’s joy, stress, or sadness. 💙",
        },
        {
            q: "Have you been getting enough sleep lately?",
            a: "Good sleep helps your mind recharge. Try to keep a consistent sleep schedule if you can. 🌙",
        },
        {
            q: "Are you taking breaks and doing things you enjoy?",
            a: "Even short breaks or a walk outside can do wonders for your mood. 🌿",
        },
        {
            q: "Do you have someone you can talk to when things feel tough?",
            a: "Reaching out to friends, family, or a counselor can make a big difference. You’re not alone. 🤝",
        },
        {
            q: "Would you like some relaxation tips or breathing exercises?",
            a: "Try this: inhale slowly for 4 seconds, hold for 4, exhale for 6. Repeat a few times. 🧘‍♂️",
        },
    ];

    // ✅ Auto-scroll to bottom when messages update
    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [messages]);

    // ✅ Send message and trigger bot response
    const sendMessage = (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        // User message
        const userMessage = { id: Date.now(), text: message, sender: "user" };
        setMessages((prev) => [...prev, userMessage]);

        setMessage("");

        // Get next question/answer
        const next = qaList[step];

        if (next) {
            setTimeout(() => {
                setMessages((prev) => [
                    ...prev,
                    { id: Date.now() + 1, text: next.q, sender: "bot" },
                ]);

                setTimeout(() => {
                    setMessages((prev) => [
                        ...prev,
                        { id: Date.now() + 2, text: next.a, sender: "bot" },
                    ]);
                }, 2000);
            }, 1000);
            setStep((prev) => prev + 1);
        } else {
            // When no more questions left
            setTimeout(() => {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now() + 3,
                        text: "You’ve done great today 💖 Remember to take care of yourself!",
                        sender: "bot",
                    },
                ]);
            }, 1000);
        }
    };

    return (
        <div className="flex flex-col h-screen p-4 bg-gray-100 max-w-10/12 mx-auto">
            {/* Chat Messages */}

            <div>
                <h3 className="mx-auto text-4xl font-bold my-7">you can share your problems here</h3>
            </div>
            <div
                ref={chatRef}
                className="flex-1 overflow-y-auto bg-white p-4 rounded-lg shadow-inner"
            >
                {messages.map((m) => (
                    <div
                        key={m.id}
                        className={`my-2 ${m.sender === "user" ? "text-right" : "text-left"}`}
                    >
                        <span
                            className={`inline-block px-3 py-2 rounded-xl ${m.sender === "user"
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-black"
                                }`}
                        >
                            {m.text}
                        </span>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <form onSubmit={sendMessage} className="mt-3 flex">
                <input
                    className="flex-1 border rounded-l-xl p-2 outline-none"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 rounded-r-xl hover:bg-blue-700"
                >
                    Send
                </button>
            </form>
        </div>
    );
};

export default Livechat;
