import { useState } from "react";
import API from "../services/api";

function AddItem({ refresh }) {

  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);

  const addItem = async () => {

    await API.post("/api/items", {
      item_name: itemName,
      quantity: quantity,
      category: "General"
    });

    setItemName("");
    setQuantity(1);

    refresh();
  };

  return (
    <div className="mb-6">

      <input
        type="text"
        placeholder="Item Name"
        value={itemName}
        onChange={(e) =>
          setItemName(e.target.value)
        }
        className="border p-2 mr-2"
      />

      <input
        type="number"
        value={quantity}
        onChange={(e) =>
          setQuantity(e.target.value)
        }
        className="border p-2 mr-2 w-20"
      />

      <button
        onClick={addItem}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add
      </button>

    </div>
  );
}

export default AddItem;