import { Navigate, Route, Routes } from 'react-router-dom'
import React,{useState} from 'react'
import Button from './component/Button.jsx'
import Input from './component/Input.jsx'
import Password from './component/Password.jsx'
import Background from './component/Background.jsx'
import CharacterCounter from './component/CharacterCounter.jsx'
import Todo from './component/Todo.jsx'
import ToggleButton from './component/ToggleButton.jsx'
import ConditionButton from './component/ConditionButton.jsx'
import LiveSearchFilter from './component/LiveSearchFilter.jsx'
import Checkbox from './component/Checkbox.jsx'
import FetchData from './component/FetchData.jsx'
import Time from './component/Time.jsx'
import Accordion from './component/Accordion.jsx'
import DarkMode from './component/DarkMode.jsx'
import FormValidation from './component/FormValidation.jsx'
import PropsDrilling from './component/PropsDrilling.jsx'
import Parent from './component/ParentCommunication.jsx'
import Timer from './component/Timer.jsx'
import Navbar from './component/nav/Navbar.jsx'

const App = () => {
  const [colour, setColour] = useState('white');

  const showColour = () =>{
    SetColour()
  }
  return (
    <div className='p-6 min-h-screen' style={{ backgroundColor: colour }} >
      <div>
        <Routes>
          <Route path='/' element={<Navbar/>}/>
          <Route path='/accordion' element={<Accordion/>}/>
          <Route path='/background' element={<Background/>}/>
          <Route path='/button' element={<Button/>}/>
          <Route path='/character-counter' element={<CharacterCounter/>}/>
          <Route path='/checkbox' element={<Checkbox/>}/>
          <Route path='/condition-button' element={<ConditionButton/>}/>
          <Route path='/darkmode' element={<DarkMode/>}/>
          <Route path='/fetch-data' element={<FetchData/>}/>
          <Route path='/form-validation' element={<FormValidation/>}/>
          <Route path='/input' element={<Input/>}/>
          <Route path='/live-search-filter' element={<LiveSearchFilter/>}/>
          <Route path='/parent-communication' element={<Parent/>}/>
          <Route path='/password' element={<Password/>}/>
          <Route path='/props-drilling' element={<PropsDrilling/>}/>
          <Route path='/time' element={<Time/>}/>
          <Route path='/timer' element={<Timer/>}/>
          <Route path='/todo' element={<Todo/>}/>
          <Route path='/toggle-button' element={<ToggleButton/>}/>
        </Routes>
      </div>
    </div>
  )
}

export default App