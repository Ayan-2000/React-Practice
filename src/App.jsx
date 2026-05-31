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

const App = () => {
  const [colour, setColour] = useState('white');

  const showColour = () =>{
    SetColour()
  }
  return (
    <div className='p-6 min-h-screen' style={{ backgroundColor: colour }} >
      <Button />
      <Input />
      <Password />
      <Background setColour={setColour}/>
      <CharacterCounter />
      <Todo />
      <ToggleButton />
      <ConditionButton />
      <LiveSearchFilter />
      <Checkbox />
      <FetchData />
      <Time/>
      <Accordion/>
      <DarkMode/>
      <FormValidation/>
      <PropsDrilling/>
      <Parent/>
      <Timer />
    </div>
  )
}

export default App