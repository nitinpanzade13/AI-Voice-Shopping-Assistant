import { useState } from "react";
import { motion } from "framer-motion";

import ShoppingList from "./components/ShoppingList";
import Recommendations from "./components/Recommendations";
import VoiceInput from "./components/VoiceInput";
import CommandHistory from "./components/CommandHistory";

function App() {

  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-6">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-gray-800">
            🛒 Voice Shopping Assistant
          </h1>

          <p className="text-gray-600 mt-3">
            Manage your shopping list using voice commands
          </p>
        </motion.div>

        {/* Workflow Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white shadow-lg rounded-2xl p-5 mb-6"
        >
          <h2 className="font-bold text-lg mb-3">
            ⚙️ How It Works
          </h2>

          <div className="flex flex-wrap justify-center gap-4 text-lg">
            <span>🎤 Voice</span>
            <span>➡️</span>
            <span>🧠 Parser</span>
            <span>➡️</span>
            <span>💾 Database</span>
            <span>➡️</span>
            <span>📋 Shopping List</span>
            <span>➡️</span>
            <span>💡 Recommendations</span>
          </div>
        </motion.div>

        {/* Voice Input Section */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white shadow-lg rounded-2xl p-6 mb-6 text-center"
        >
          <h2 className="text-xl font-semibold mb-4">
            🎤 Give Voice Command
          </h2>

          <VoiceInput refresh={refresh} />

          <p className="text-gray-500 text-sm mt-3">
            Example: "Add 2 bottles of milk"
          </p>
        </motion.div>

        {/* Shopping List */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white shadow-lg rounded-2xl p-6 mb-6"
        >
          <ShoppingList refreshKey={refreshKey} />
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white shadow-lg rounded-2xl p-6"
        >
          <Recommendations refreshKey={refreshKey} />
        </motion.div>
        {/* Command History */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white shadow-lg rounded-2xl p-6 mt-6"
        >
          <CommandHistory refreshKey={refreshKey} />
        </motion.div>
      </div>
    </div>
  );
}

export default App;