import React, {useState, useEffect} from 'react'
import Banner from '../components/Banner/Banner'
import Card from '../components/Card/Card'
import axios from "axios"
import Flag from '../components/Flag/Flag'

const API = "https://www.themealdb.com/api/json/v1/1/search.php?s=a"

function Home() {
  const [list, setList] = useState([])

  async function getMeals () {
    try {
      const res = await axios.get(API)
      console.log(res);   
      setList(res.data.meals)   
    } catch (error) {
      console.log(error);      
    }
  }

  useEffect(() => {
    getMeals()
  }, [])
  return (
    <div>
      <Banner />
      <div className='home'>
        {
          list.map((item) => (
            <Card key={item.idMeal} data={item} />
          ))
        }
      </div>
      <Flag />
    </div>
  )
}

export default Home
