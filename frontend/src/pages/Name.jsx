import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Name = () => {
  const [text, setText] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  const fetchData = async (letter) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
      );
      setText(res.data.meals || []);
    } catch (error) {
      setError(error);
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="p-6">
      {/* 🔤 Alphabet Section */}
      <div className="text-center mb-6">
        {letters.map((letter, index) => (
          <span key={letter}>
            <span
              onClick={() => fetchData(letter)}
              className="cursor-pointer text-orange-400 mx-1 hover:underline"
            >
              {letter}
            </span>
            {index !== letters.length - 1 && (
              <span className="text-gray-400"> / </span>
            )}
          </span>
        ))}
      </div>

      {/* ⏳ Loading */}
      {loading && <div className="text-center">Loading...</div>}

      {/* 🍽️ Meals Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {text.map((item, index) => (
          <div
            key={index}
            className="text-center cursor-pointer"
            onClick={() => nav(`/meals/${item.idMeal}`)}
          >
            <img
              src={item.strMealThumb}
              alt={item.strMeal}
              className="w-full h-60 object-cover rounded-lg mb-4"
            />
            <h4 className="text-lg text-orange-400">
              {item.strMeal}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Name;