import { useState } from 'react';

import { useSelector, useDispatch } from 'react-redux';

import './App.css';

function App() {

  const [task, setTask] = useState("");

  const [editIndex, setEditIndex] =useState(-1);

  const state = useSelector((state) => state);

  const dispatch = useDispatch();

  function AddTask(e) {

    e.preventDefault();

    if (task.trim() === "") {
      alert("Enter task");
      return;
    }

    dispatch({
      type: "Add_Iteam",
      payload: task
    });

    setTask("");
  }

  function EditTask(item, index) {

    setTask(item);

    setEditIndex(index);
  }

  function UpdateTask() {

    dispatch({
      type: "Update_Iteam",
      payload: {
        index: editIndex,
        newText: task
      }
    });

    setTask("");

    setEditIndex(-1);
  }

  return (

    <div>

      <h1>Todo_list using Redux App</h1>

      <form onSubmit={AddTask}>

        <input
          type="text"
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
        />

        <button
          type="submit"
          disabled={editIndex !== -1}
        >
          Add
        </button>

        <button
          type="button"
          onClick={UpdateTask}
          disabled={editIndex === -1}
        >
          Update
        </button>

      </form>

      <ul>

        {state.arr.map((item, index) => (

          <li key={index}>

            {item}

            <button
              onClick={() =>
                dispatch({
                  type: "Delete_Iteam",
                  payload: index
                })
              }
            >
              Delete
            </button>

            <button
              onClick={() =>
                EditTask(item, index)
              }
            >
              Edit
            </button>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;