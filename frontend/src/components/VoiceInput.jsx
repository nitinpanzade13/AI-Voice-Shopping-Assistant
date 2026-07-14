import { useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

function VoiceInput({ refresh }) {

    const [listening, setListening] = useState(false);
    const [success, setSuccess] = useState(false);

    const startListening = () => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech Recognition is not supported in this browser");
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.start();

        setListening(true);

        recognition.onresult = async (event) => {

            const text = event.results[0][0].transcript;

            alert("You said: " + text);

            try {
                await API.post("/api/voice", {
                    text: text
                });

                refresh();

                setSuccess(true);

                setTimeout(() => {
                    setSuccess(false);
                }, 2000);

            } catch (error) {
                console.error(error);
                alert("Failed to process command");
            }

            setListening(false);
        };

        recognition.onerror = () => {
            setListening(false);
        };

        recognition.onend = () => {
            setListening(false);
        };
    };

    return (
        <div className="mb-6">

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={startListening}
                className="bg-green-500 text-white px-4 py-2 rounded shadow"
            >
                🎤 Speak
            </motion.button>

            {listening && (
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 1
                    }}
                    className="mt-3 text-red-500 font-bold"
                >
                    🎤 Listening...
                </motion.div>
            )}

            {success && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 text-green-600 font-bold"
                >
                    ✅ Command Executed
                </motion.div>
            )}

        </div>
    );
}

export default VoiceInput;