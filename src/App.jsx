import {  useState } from 'react'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons'
function App() {

  const [task, settask] = useState("")
  const [checked, setchecked] = useState([])

  const addTask = () => {
    if(task == "") {
      return;
    }
      setchecked([...checked, task])
      settask("")
    
  }

  function del(ind) {
  const delTask = checked.filter((ele, i) => i !== ind);
  setchecked(delTask);
}

  const ent = (e) => {
    if(e.key === "Enter") {
      addTask()
    }
  };

  console.log(task)


  return (
    <div>
      <h1 className='headname'>Todo List</h1>

      <label htmlFor="" className='label1'>Enter a Task &ensp;</label> <br />
      <input type="text" placeholder='Enter a task...' value={task}   onChange={(e) => settask(e.target.value)} onKeyDown={ent}/>

     {checked.length > 0 && (
  <ol>
    {checked.map((ele, ind) => (
      <li key={ind} className='list'>{ele}
        <button className="delete-btn" onClick={() => del(ind)}>
          <FontAwesomeIcon icon={faCircleXmark} />
        </button>
      </li>
    ))}
  </ol>
)}

    </div>
  )
}

export default App
