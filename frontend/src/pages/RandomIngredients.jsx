import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const RandomIngredients = () => {
    const [ingredients, setIngredients] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await axios.get(
                "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
            );
            setIngredients(res.data.meals);
        } catch (err) {
            setError(err);
            console.error("Error fetching data:", err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);
    if (error) {
        return <div className="text-red-500 text-center">Error: {error.message}</div>;
    }
    if (loading) {
        return <div className="text-center">Loading...</div>;
    }
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
            {ingredients.slice(17, 21).map((item, index) => (
                <div key={index} className="text-center cursor-pointer" onClick={() => navigate(`/meals/${item.strIngredient}`)}>
                    <img src={`https://www.themealdb.com/images/ingredients/${item.strIngredient}.png`} alt={item.strIngredient} className="w-60 h-50 object-cover rounded-lg mb-4 hover:scale-105 transition duration-300"/>
                    <h4 className="text-lg text-orange-400">{item.strIngredient}</h4>
                </div>
            ))}
        </div>
    );
};
export default RandomIngredients;