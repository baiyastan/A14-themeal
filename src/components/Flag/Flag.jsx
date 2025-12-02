import React from 'react'
import { flags } from '../../data/list'
import { Link } from 'react-router-dom'

const API_IMAGE = "https://www.themealdb.com/images/icons/flags/big/64"
function Flag() {
  return (
    <div>
      {
        flags.map((item) => (
            <Link to={``}>
                <img src={`${API_IMAGE}/${item.img}.png`} alt='' />
            </Link>
        ))
      }
    </div>
  )
}

export default Flag
