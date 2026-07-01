import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import axios from 'axios';


const RandomMeal = () => {
    const [text, setText] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const nav = useNavigate()
    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await axios.get("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
            console.log(res);
            setText(res.data.meals);
        } catch (error) {
            setError(error);
            console.error("Error data fetching", error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);
    if (error) {
        return <div>Error: {error.message}</div>;
    }
    if (loading) {
        return <div>Loading....</div>;
    }
    return (
        <div className='grid grid-cols-4 gap-6 p-10 my-2'>
            {text.slice(0,8).map((item, index) =>
                <div key={index} className='text-center' onClick={() => nav(`/meals/${item.strMeal}`)}>
                    <img src={item.strMealThumb} alt={item.strMeal} className='w-full h-60 object-cover rounded-lg mb-4 cursor-pointer' />
                    <h4 className='text-l text-orange-400 m-2 text-center cursor-pointer'>{item.strMeal}</h4>
                </div>)}
        </div>
    )
}

export default RandomMeal
