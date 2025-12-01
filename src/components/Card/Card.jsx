import React from 'react'
import "./Card.css"

function Card({data}) {
  return (
    <div className='card'>
      <img src={data.strMealThumb} alt="" />
      <h4>{data.strMeal}</h4>
    </div>
  )
}

export default Card
