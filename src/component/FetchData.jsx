import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const FetchData = () => {
    const [data, SetData] = useState([])

    useEffect(()=>{
        const fetchData = async() =>{
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            const dat = await res.json();
            SetData(dat)
        }
        fetchData()
    },[])
  return (
    <div className='bg-gray-400 p-4 mt-4 flex-col items-center w-fit justify-between rounded-xl'>
        {
           data.map((Item, index)=>
            <div key={index} className='bg-gray-500 rounded-xl p-4 flex-col mt-4'>
                <div className='font-bold'>{Item.name}</div>
                <div className=''>{Item.email}</div>
                <br />
            </div>
        )
        }

    </div>
  )
}

export default FetchData