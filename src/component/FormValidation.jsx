import React,{useState} from 'react'

const FormValidation = () => {
    const [name, SetName] = useState("")
    const [pass, SetPass] = useState("")

    const showUser = (e) =>{
        SetName(e.target.value)
    }

    const showPass = (e) =>{
        SetPass(e.target.value)
    }

  return (
    <div className='flex mt-4'>
        <div className='flex bg-gray-400 rounded-xl p-4 items-center w-fit '>
            <form action="" className='flex flex-col gap-4'>
                <div className='flex items-center justify-between gap-4'>
                    <label className='font-bold'>Username</label>
                    <input type="text" required className='bg-white rounded-xl p-4 ' value={name} onChange={showUser} placeholder='Type Username...'/>
                </div>
                <div className='flex items-center justify-between gap-4'>
                    <label className='font-bold'>Password</label>
                    <input type="password" required className='bg-white rounded-xl p-4' value={pass} onChange={showPass} placeholder='Type Password...'/>
                </div>
                <div className='flex justify-center bg-green-600 hover:bg-green-700 transition-colors duration-500  rounded-xl cursor-pointer font-bold '>
                    <button className='cursor-pointer'>Submit</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default FormValidation