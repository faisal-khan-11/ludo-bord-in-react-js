import { useState } from "react";

function ToDo() {
  let [ToDo,SetToDo] = useState([]);
  let [NewToDo,SetNewToDo]=useState("");

  let AddNewTodo = () => {
    if (NewToDo.trim()){
      SetToDo([...ToDo,NewToDo])
      SetNewToDo("");
     }
   
  };

  let UpdateToDo=(event)=>{
    SetNewToDo(event.target.value)
  }
  return (
    <>
      <div className="ToDoList">
        <h3>ToDo List</h3>
        <input type="text" placeholder="Add Task Here"value={NewToDo} onChange={UpdateToDo} />
        <button onClick={AddNewTodo}>Add ToDo</button>

        <hr />
        
        <h3>ToDo List Here</h3>

        <ul>{ToDo.map((ToDo) => (
             <li>{ToDo}</li>
        ))}
        </ul>
      </div>
    </>
  );
}
export default ToDo;
