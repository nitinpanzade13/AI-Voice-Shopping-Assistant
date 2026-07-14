import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../services/api";

function CommandHistory({ refreshKey }) {

    const [history, setHistory] = useState([]);

    useEffect(() => {

        const loadHistory = async () => {

            const response =
                await API.get("/api/history");

            setHistory(response.data);
        };

        loadHistory();

    }, [refreshKey]);

    return (
        <div>

            <h2 className="text-2xl font-bold mb-4">
                📜 Voice Command History
            </h2>

            {
                history.map((item, index) => (

                    <motion.div
                        key={item.id}
                        initial={{
                            opacity: 0,
                            x: -30
                        }}
                        animate={{
                            opacity: 1,
                            x: 0
                        }}
                        transition={{
                            delay: index * 0.1
                        }}
                        className="border rounded-lg p-3 mb-2 bg-gray-50"
                    >
                        🎤 {item.action} {item.item_name}
                    </motion.div>
                ))
            }

        </div>
    );
}

export default CommandHistory;