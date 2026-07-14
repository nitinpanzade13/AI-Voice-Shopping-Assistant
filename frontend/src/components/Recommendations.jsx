import { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

function Recommendations({ refreshKey }) {

  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {

    const loadRecommendations = async () => {
      try {
        const response = await API.get(
          "/api/recommendations"
        );

        setRecommendations(
          response.data.recommendations
        );
      } catch (error) {
        console.error(
          "Error loading recommendations:",
          error
        );
      }
    };

    loadRecommendations();

  }, [refreshKey]);

  return (
    <div>

      <h2 className="text-2xl font-bold mb-4">
        💡 Recommendations
      </h2>

      {recommendations.length === 0 ? (
        <p className="text-gray-500">
          No recommendations available.
        </p>
      ) : (
        recommendations.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              delay: index * 0.15
            }}
            className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-2 shadow-sm"
          >
            💡 {item}
          </motion.div>
        ))
      )}

    </div>
  );
}

export default Recommendations;