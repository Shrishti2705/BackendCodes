import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {

 

 const[urls, setUrls]=useState([])
 const [inputUrl, setInputUrl]=useState("")
const [shortenURL, setShortenUrl]=useState(null)



const fetchUrls=async()=>{
const response=await axios.get('http://localhost:5173/short/url/')
const responseData=response.data
setUrls(responseData.getUrls)
}

useEffect(() => {
fetchUrls()
}, [])


const createShortUrl=async()=>{
  const response=await axios.post('http://localhost:5173/short/url',{
    url:inputUrl
  })

  setInputUrl("")
  fetchUrls()
}


  return (
    <div className='w-full max-w-5xl h-screen p-10 flex justify-center'>
      <div className='flex flex-col gap-10'><h1 className="text-5xl font-bold">Here Shorten your long URL?</h1>
      <div className= "flex items-center gap-2">
        <input type="url" placeholder='place your long url' className='w-full h-12 outline-none p-2 border border-gray-500'value={inputUrl} onChange={(e)=>setInputUrl(e.target.value)}/>
        <button className='bg-orange-400 text-white p-4 text-2xl rounded-xl cursor-pointer'onClick={createShortUrl}>Shorten</button>
      </div>
      


 <ul className='flex flex-col gap-4'>{urls.map((url)=>{
  return  <li key={url._id} className='flex gap-4 w-full  items-center'>
        <a href={`http://localhost:3000/${url.shortCode}`}target='blank' className='shrink-0'>{url.shortCode}</a>
        <span className='truncate flex-1 w-150'>{url.originalURL}</span>
        <span className='flex gap-2 shrink-0'>
          <button className='bg-orange-400 text-white text-xl rounded p-2 cursor-pointer'>Copy</button>
          <button className='bg-orange-400 text-white text-xl rounded p-2 cursor-pointer'>Delete</button>
        </span>
        </li>
    
 
})}
</ul>
      </div>
      </div>
    
  )
}

export default App