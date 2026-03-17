import { useState } from "react";
import { FaStar } from "react-icons/fa";

function InformationPanel({ user, onOpenModal }) {
  const [rating, setRating] = useState(0);

  return (
    <div className="bg-gray-100 p-4 rounded-md">
      <h4 className="text-lg font-semibold mb-2">
        {user.name}'s Info
      </h4>

      <p className="text-sm">Email: {user.email}</p>
      <p className="text-sm mb-3">Age: {user.age}</p>

      <div className="mb-2">
        {[1, 2, 3, 4, 5].map((num) => (
          <FaStar
            key={num}
            onClick={() => setRating(num)}
            className="inline-block cursor-pointer text-xl mr-1 hover:scale-110 transition"
            color={num <= rating ? "gold" : "lightgray"}
          />
        ))}
      </div>

      <p className="text-sm mb-3">Rating: {rating} / 5</p>

      <button
        onClick={() => onOpenModal(user.name)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
      >
        Show Name in Modal
      </button>
    </div>
  );
}

export default InformationPanel;
