import axios from 'axios'
import { useState, useEffect } from 'react'
import './user.css'
function User() {
  const [menu, setMenu] = useState([])

  useEffect(() => {
    axios.get(`https://jocodehotel.onrender.com/api/getmenu`).then((res) => {
      setMenu(res.data)
    }).catch((err) => {
      console.log(err)
    }
    )
  }, [])


  return (
    <div className='wrapper'>
      {
        menu.map((item) => (
          <div className='card' key={item.id}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <h4>${item.price}</h4>
          </div>
        ))
      }
    </div>
  )
}

export default User
