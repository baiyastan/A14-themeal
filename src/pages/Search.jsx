import React, {useState, useEffect} from 'react'
import axios from 'axios'
import Card from '../components/Card/Card'

const API = "https://www.themealdb.com/api/json/v1/1/search.php?s="

function Search() {
    const [box, setBox] = useState([])

    async function getMealBySearch () {
        try {
            const res = await axios.get()
        } catch (error) {
            
        }
    }
  return (
    <div>
      Search
    </div>
  )
}

export default Search
