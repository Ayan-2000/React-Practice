import React,{useState, useEffect} from 'react'

const Time = () => {
    const [time, SetTime] = useState(new Date())

    const ampm    = time.getHours() >= 12 ? 'PM' : 'AM'

    useEffect(()=>{
        const Time = setInterval(() =>{
            SetTime(new Date())
        },1000)
        return()=>clearInterval(Time)
    },[])
  return (
    <div className='mt-4 bg-gray-400 flex items-center justify-center w-fit rounded-2xl p-4'>
        <div className='bg-white rounded-2xl p-4'>
            <span className='font-bold'>{time.getHours()}:<span>{time.getMinutes()}</span>:<span>{time.getSeconds()}</span><span>{ampm}</span></span>
        </div>
    </div>
  )
}

export default Time