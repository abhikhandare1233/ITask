import { useState,useEffect} from "react";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showfinished, setshowfinished] = useState(false)

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if(todostring){
      let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)
    }
  }, [])
  


  

  const savetostorage = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

    const handlefinished = (e) => {
    setshowfinished(!showfinished)
  }
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: true }]);
    setTodo("");
    savetostorage();
  };
  const handleedit = (e, id) => {
    let t = todos.filter((item) => {
      return item.id === id;
    });
    setTodo(t[0].todo);
    let newtodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newtodos);
    savetostorage();
  };
  const handledelete = (e, id) => {
    let newtodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newtodos);
    savetostorage();
  };

  const handlechange = (e) => {
    setTodo(e.target.value);
  };

  const handlecheckbox = (e) => {
    let id = e.target.name;

    let newindex = todos.findIndex((item) => {
      return item.id === id;
    });

    let newtodos = [...todos];
    newtodos[newindex].iscompleted = !newtodos[newindex].iscompleted;
    setTodos(newtodos);
    savetostorage();
  };
  return (
    <>
      <Navbar />
      <div className="container mx-auto bg-violet-100 min-h-screen my-2 px-4 rounded-xl">
        <div className="">
          <h1 className="font-bold">Add your todo</h1>
          <input
            onChange={handlechange}
            value={todo}
            className="bg-white w-3/4"
            type="text"
          />
          <button
            onClick={handleAdd}
            className="bg-violet-800 text-white rounded-sm mx-4 px-2 cursor-pointer hover:bg-violet-900"
          >
            Add
          </button>
        </div>
        <h1 className="font-bold">your todo</h1>
        <input className="my-4" type="checkbox" onChange={handlefinished} checked={showfinished} /><span className="m-2 items-center">showfinished</span>
        <div className="todos">
          {todos.length === 0 && (
            <div className="mx-5 my-4">No todos to display</div>
          )}
          {todos.map((item) => {
            return  (showfinished || item.iscompleted) &&<div key={item.id} className="todo flex justify-between my-2">
                <div className="flex gap-5">
                  <input
                    name={item.id}
                    onChange={handlecheckbox}
                    type="checkbox"
                    value={item.iscompleted}
                  />
                  <h1 className={item.iscompleted ? "" : "line-through"}>
                    {item.todo}
                  </h1>
                </div>
                <div className="button flex h-full ">
                  <button
                    onClick={(e) => handleedit(e, item.id)}
                    className="bg-violet-700 text-white rounded-sm mx-2 px-2 cursor-pointer hover:bg-violet-900"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      handledelete(e, item.id);
                    }}
                    className="bg-violet-700 text-white rounded-sm  mx-2 px-2 cursor-pointer hover:bg-violet-900"
                  >
                    Delete
                  </button>
                </div>
              </div>
            
          })}
        </div>
      </div>
    </>
  );
}

export default App;
