import './style.css';
import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [data, setData] = useState({
    toDo: [],
    inProgress: [],
    done: [],
  });

  const handleAdd = () => {
    const taskToAdd = textInput.current.value;

    setData({
      toDo: [...data.toDo, { name: taskToAdd }],
      inProgress: [...data.inProgress],
      done: [...data.done],
    });
  };

  const deleteTask = (status, index) => {
    data[status].splice(index, 1);

    setData({ ...data });
  };

  const startTask = (index) => {
    let dataIndex = data.toDo[index];
    data.toDo.splice(index, 1);
    console.log(data);
    setData({
      ...data,

      inProgress: [...data.inProgress, dataIndex],
    });

    console.log(data);
  };

  const finishTask = (index) => {
    let dataIndex = data.inProgress[index];
    data.inProgress.splice(index, 1);

    setData({
      ...data,

      done: [...data.done, dataIndex],
    });
  };

  const stopTask = (index) => {
    let dataIndex = data.inProgress[index];
    data.inProgress.splice(index, 1);

    setData({
      ...data,

      toDo: [...data.toDo, dataIndex],
    });
  };
  useEffect(() => {}, [data]);
  // const textInput = useRef(null);
  const textInput = useRef(null);
  return (
    <div className="App">
      <div className="add-task-container">
        <div>
          <h2>Add Task</h2>
          <input type="text" ref={textInput} />
          <button onClick={handleAdd}>Add Task</button>
        </div>
      </div>
      <div className="task-container">
        <div className="todo">
          <h1>To Do:</h1>
          {data.toDo.map((toDo, index) => {
            return (
              <div className="task" key={index}>
                <h2>{toDo.name}</h2>
                <button
                  onClick={() => {
                    startTask(index);
                  }}
                >
                  start
                </button>
                <button
                  onClick={() => {
                    deleteTask('toDo', index);
                  }}
                >
                  delete
                </button>
              </div>
            );
          })}
        </div>

        <div className="inprogress">
          <h1>In Progress:</h1>
          {data.inProgress.map((toDo, index) => {
            return (
              <div className="task" key={index}>
                <h2>{toDo.name}</h2>
                <button
                  onClick={() => {
                    stopTask(index);
                  }}
                >
                  stop
                </button>
                <button
                  onClick={() => {
                    finishTask(index);
                  }}
                >
                  finish
                </button>
              </div>
            );
          })}
        </div>

        <div className="done">
          <h1>Done:</h1>
          {data.done.map((toDo, index) => {
            return (
              <div className="task" key={index}>
                <h2>{toDo.name}</h2>
                <button
                  onClick={() => {
                    deleteTask('done', index);
                  }}
                >
                  delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
