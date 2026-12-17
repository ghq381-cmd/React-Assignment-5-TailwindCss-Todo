
import { useState } from "react";
import "./App.css";
function App() {

  const [input, setInput] = useState("");

  const [todos, setTodos] = useState([
    "Job Tasks . ",
    "Recite quran . ",
    "Read Book . ",
    "Complete Homework . ",
  ]);

  function addTodo(event) {
    event.preventDefault();

    setTodos([...todos, input]);

    setInput("");
  }

  function deleteTodo(index) {
    const newTodos = [...todos];

    newTodos.splice(index, 1);

    setTodos(newTodos);
  }

  return (
    <>
      <div className="bg-[ #ffdec6]  min-h-100vh w-50% flex flex-col m-8 items-center">

        <h1 className="text-[55px] fon font-bold mt-4 mb-6">Todo App</h1>

        <div className="flex flex-row">


          <form onSubmit={addTodo} className="todo-main">

            <input
              className="p-5 mb-3 mt-2 ml-4 pr-12 rounded-2xl mr-3 bg-white"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              type="text"
              placeholder="Enter a Todo"
              required
            />

            <button className="pr-6.5 pl-6.5 pt-2 pb-2 rounded-xl bg-[rgb(146,255,146)] border-[3px] border-solid border-[rgb(46,255,46)]   " type="submit">
              Add
            </button>

          </form>
        </div>

        <ul className="flex flex-col items-center justify-around gap-4">

          {todos.map((element, index) => {
            return (
              <li key={index}>
                {element}

                <button
                  className="w-25 py-1.5 px-px rounded-2xl bg-[rgb(146,255,146)] border-2 border-[#00ff26c7]"
                  onClick={() => deleteTodo(index)}
                >
                  delete
                </button>

              </li>

            );
          })}
        </ul>
      </div>

    </>
  );
}

export default App;