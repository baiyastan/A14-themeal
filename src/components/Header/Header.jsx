import React,{useState} from 'react'
import "./Header.css"
import { Link, useNavigate } from 'react-router-dom'

function Header() {
  const [text, setText] = useState("")
  const navigate = useNavigate()

  function goToSearch(e) {
    if(e.keyCode === 13) {
      navigate(`/search/${text}`)
      setText("")
    }
  }

  return (
    <header className='header'>
      <div className='brand'>
        <img src="https://www.themealdb.com/images/logo.svg" alt="" />
      </div>
      <div className='header-nav'>
        <Link className='nav-link active' to="/">HOME</Link>
        <Link className='nav-link' to="/api">API</Link>
        <input 
          value={text}
          onChange={(e) => setText(e.target.value)} 
          type="text" 
          placeholder='Search'
          onKeyDown={goToSearch}
        />
      </div>
    </header>
  )
}

export default Header
