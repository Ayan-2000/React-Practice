import React,{useState} from 'react'
import { MdDeleteOutline } from "react-icons/md";

const Todo = () => {
    const [task, SetTask] = useState("")
    const [arrTask, SetArrTask] = useState([])

    const addTask =()=>{
        if(task.trim() !== ""){
            SetArrTask([...arrTask, task])
            SetTask('')
        }
    }

    const deleteTask =(indx) =>{
        const updateTask = arrTask.filter((__,i) => i !== indx)
        SetArrTask(updateTask)
    }

  return (
    <div className='mt-4 flex gap-4'>
        <div className='bg-gray-300  rounded-xl p-4 items-center justify-center'>
            <div  className='items-center justify-center p-4  bg-white outline-none rounded-xl' >
                <input type="text" placeholder='Type Task...' className='p-4 outline-none' value={task} onChange={(e) => SetTask(e.target.value) } />
                <button className='bg-purple-300 items-center justify-center p-4 rounded-xl font-bold cursor-pointer hover:bg-purple-400' onClick={addTask}>Submit</button>
            </div>

            {arrTask.length > 0 &&
                  <div className='items-center justify-between p-4 bg-purple-200 mt-4 rounded-xl'>
                      {arrTask.map((item, index) => (
                          <li className='flex justify-between list-inside font-bold' key={index}>{item} <span><MdDeleteOutline size={20} className='text-red-500 cursor-pointer' onClick={()=>deleteTask(index)} /></span></li>                          
                      ))}

                      
                  </div>
            }
            
        </div>
    </div>
  )
}

export default Todo