import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'


const App = () => {
    const [data, setdata] = useState(null)
  useEffect(() => {
    axios.get('/api/data')
      .then(response => {
        setdata(response.data)
      })
      .catch(error => {
        console.error('Error fetching data:', error)
      }),[]})

  return (
    <div>
      
<h1>{data ? data.message : "Loading..."}</h1>

    </div>
  )
}

export default App
