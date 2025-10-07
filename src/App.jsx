import { useRef, useState } from "react";

const App = () => {
  const ipRef = useRef();
  const [todo, setTodo] = useState([]);
  // const [checked, setChecked] = useState(false);

  const [errorMsg, setErrorMsg] = useState(false);
  const handleSubmit = () => {
    const value = ipRef.current.value;
    if (value == "") {
      setErrorMsg(true)
      return
    } else { 
      setErrorMsg(false)
    const newTodo = {
      title: value,
      date: new Date(),
      done: false,
    };
    setTodo([newTodo, ...todo]);
    ipRef.current.value = "";
  }
  };

  // const removeTodo = (index) => {
  //   const newTodos = todo.filter((element, i) => i != index);
  //   setTodo(newTodos);
  // };

  // const formatDate = (date) => {
  //   return date.toLocaleDateString("en-GB", {
  //     day: "2-digit",
  //     month: "2-digit",
  //     year: "numeric",
  //   });
  // };

  // const formattedTime = (date) => {
  //   return date.toLocaleTimeString("en-GB", {
  //     hour: "2-digit",
  //     minute: "2-digit",
  //     hour12: true,
  //   });
  // };

  const toggleDone = (index) => {
    const updatedTodos = [...todo];
    updatedTodos[index].done = !updatedTodos[index].done;
    setTodo(updatedTodos);
  };

  return (
    <div className="w-[450px] mx-auto shadow-lg rounded-lg p-5">
      <h1 className="mb-5">Todo Tasks</h1>
      <div className="flex relative bg-shadow-white mb-5">
        <input
          type="text"
          placeholder="Enter your name"
          ref={ipRef}
          className="w-full px-4 py-2 rounded-lg outline-0 shadow-lg drop-shadow-lg"
        />
        <button
          onClick={handleSubmit}
          className="absolute right-1 top-1 bg-orange-400 px-4 py-1 rounded-lg text-shadow-white"
        >
          Add
        </button>
      </div>
      {errorMsg && <p className="text-red-500 px-2">Enter a task to add</p>}

      {(todo.length > 0 && (
        <div className="flex flex-col gap-2 justify-center">
          {todo.map((items, index) => (
            <div key={index} className="flex   items-center gap-2 px-4 py-1">
              <input
                type="checkbox"
                checked={items.done}
                onChange={() => toggleDone(index)}
              />

              <p
                className={`rounded-md p-2 w-full text-justify ${
                  items.done ? "text-neutral-400 line-through" : ""
                }`}
              >
                {items.title}
              </p>

              {/* <div className="flex flex-col justify-center text-sm text-neutral-300">
                  <p>Created on: {formatDate(items.date)}</p>
                  <p>{formattedTime(items.date)}</p>
                </div> */}

              <button
                className={`text-white px-2 py-1 rounded-lg ${
                  items.done ? "cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                <svg
                  class="w-6 h-6 text-neutral-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )) || <p className="px-2">Todo list is empty</p>}

      <div className="flex justify-between items-center mt-3">
        <p className="px-2">
          You have {todo.length} pending {todo.length > 1 ? "tasks" : "task"}
        </p>
        <button onClick={() => setTodo([]) } className="bg-violet-500 p-2 text-white rounded-xl">Clear All</button>
      </div>
    </div>
  );
};

export default App;
