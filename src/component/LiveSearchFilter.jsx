import React,{useState} from 'react'

const LiveSearchFilter = () => {
    const [item, SetItem] = useState("")
    const fruit = ["Apple", "Banana", "Mango","Cow"];

    const fiteredUser = fruit.filter((items) => 
        items.toLowerCase().includes(item.toLowerCase())
    );
  return (
    <div>
        <div className='bg-gray-400 p-4 items-center justify-center mt-4 rounded-xl w-fit '>
            <input type="text" placeholder='Searchg Here...' onChange={(e) =>SetItem(e.target.value)} className='bg-white rounded-xl p-4' />
            
            {
                item.trim() !== "" &&
                fiteredUser.map((Item, index) =>(
                    <h3 className='font-bold' key={index}>{Item}</h3>
                ))
            }
        </div>

    </div>
  )
}

export default LiveSearchFilter