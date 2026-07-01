import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import axios from 'axios';

const PopularIngredients = () => {
const [text,setText]=useState([]);
    const [error,setError]=useState(null);
    const [loading, setLoading]=useState(false);
    const nav=useNavigate()
    const fetchData=async ()=>{
        try {
            setLoading(true);
            const res=await axios.get("https://www.themealdb.com/api/json/v1/1/list.php?i=list")
            console.log(res);
            setText(res.data.meals);
        } catch (error) {
            setError(error);
            console.error("Error data fetching", error);
        } finally{
            setLoading(false);
        }
    };
    useEffect(()=>{
        fetchData();
    },[]);
    if (error){
        return <div>Error: {error.message}</div>;
    }
    if (loading){
        return <div>Loading....</div>;
    }
  return (
    <div className='grid grid-cols-4 gap-10 p-6 my-2 w-full'>
      {text.slice(0,4).map((item,index)=>
    <div className='text-center' onClick={()=>nav(`/meals/${item.strIngredient}`)}>
        <img src={item.strThumb} alt={item.meals} className='h-50 w-60 object-cover rounded-lg mb-4 cursor-pointer'/>
        <h4 className='text-l text-orange-400 m-2 text-center cursor-pointer'>{item.strIngredient}</h4>
    </div> )}
    </div>
  )
}
export default PopularIngredients