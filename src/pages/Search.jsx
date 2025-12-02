import React, {useState, useEffect} from 'react'
import axios from 'axios'
import Card from '../components/Card/Card'
import {useParams} from "react-router-dom"

const API = "https://www.themealdb.com/api/json/v1/1/search.php?s="

function Search() {
    const [box, setBox] = useState([])
    const {title} = useParams()

    async function getMealBySearch () {
        try {
            const res = await axios.get(API+title)
            console.log(res);
            setBox(res.data.meals)
            
        } catch (error) {
            console.log(error);
            
        }
    }

   useEffect(() => {
    getMealBySearch()
   }, [title])

  return (
    <div>
      <div className='home'>
        {
          box.map((item) => (
            <Card key={item.idMeal} data={item} />
          ))
        }
      </div>
    </div>
  )
}

export default Search
