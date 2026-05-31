import React, { useState, useEffect } from 'react'

const Timer = () => {
    const [time, SetTime] = useState(0)
    const [running, SetRunning] = useState(false)

    useEffect(() => {
        if (!running) return;

        const interval = setInterval(() => {
            SetTime(t => t + 10)
        }, 10)

        return () => clearInterval(interval)
    }, [running])

    const format = (ms) => {
        const s = Math.floor(ms / 1000)
        const m = Math.floor(s / 60)
        return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:${String(Math.floor(ms % 1000) / 10).padStart(2, "0")}`
    }
    return (
        <div className='flex-col bg-gray-400 justify-center items-center p-4 rounded-2xl mt-4 w-fit'>
            <h1 className='items-center justify-center font-bold text-2xl text-green-900 mb-2'>Stop Watch</h1>
            <h1 className='font-bold text-black text-2xl items-center justify-center'>{format(time)}</h1>
            <div className='items-center justify-between space-x-2'>
                <button className='bg-gray-500 hover:bg-gray-600 transition-colors duration-400 p-4 rounded-2xl items-center cursor-pointer font-bold' onClick={() => SetRunning(r => !r)}>{running ? "Pause" : "Start"}</button>
                <button className='bg-gray-500 hover:bg-gray-600 transition-colors duration-400 p-4 rounded-2xl items-center cursor-pointer font-bold' onClick={() => { SetRunning(false), SetTime(0) }}>Reset</button>
            </div>
        </div>
    )
}

export default Timer