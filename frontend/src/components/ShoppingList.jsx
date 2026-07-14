import { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

function ShoppingList({ refreshKey }) {

  const [items, setItems] = useState([]);

  const loadItems = async () => {

    const response =
      await API.get("/api/items");

    setItems(response.data);
  };

  const deleteItem = async (id) => {

    await API.delete(`/api/items/${id}`);

    loadItems();
  };

  useEffect(() => {
    loadItems();
  }, [refreshKey]);

  return (
    <div>

      <h2 className="text-xl font-bold mb-4">
        Shopping List
      </h2>

      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="border p-3 mb-2 rounded shadow-md"
        >
          <p>
            <b>{item.item_name}</b>
          </p>

          <p>
            Quantity: {item.quantity}
          </p>

          <p>
            Category: {item.category}
          </p>

          <button
            onClick={() => deleteItem(item.id)}
            className="bg-red-500 text-white px-3 py-1 rounded mt-2"
          >
            Delete
          </button>

        </motion.div>
      ))}
    </div>
  );
}

export default ShoppingList;