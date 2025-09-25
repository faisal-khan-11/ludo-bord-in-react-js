import { useState } from "react";

function AddtoDo() {
  let [ToDo, SetToDo] = useState([]);
  let [NewToDo, SetNewToDo] = useState("");

 let AddToDo=()=>{
    SetToDo([...ToDo,NewToDo])
    SetNewToDo("");
 }
  let UpdateToDo=(event)=>{
    SetNewToDo(event.target.value)
  }
  return (
    
      <div>
        <h2>ToDo list here</h2>

        <input type="text" placeholder="add here" value={NewToDo} onChange={UpdateToDo} />
        <button onClick={AddToDo}>add to do</button>
        <hr />
        <h2>todo list here</h2>
        <ul>{ToDo.map((ToDo) => (
             <li>{ToDo}</li>
        ))}
        </ul>
      </div>
    
  );
}
export default AddtoDo;
