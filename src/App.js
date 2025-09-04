import React, { useState } from 'react'
import Summary from "./components/Summary";
import Todo from "./components/Todo"

function App() {
  const [tasks, setTasks] = useState([]);
  const [showSummary, setShowSummary] = useState(false);

  const addTask = (task) => {
    setTasks([...tasks, { id: Date.now(), ...task }]);
  };

  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, ...updatedTask } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <>
      <h2 >TO-DO App</h2>
      <Todo addTask={addTask} />

      <button onClick={() => setShowSummary(true)}>
        Show Summary
      </button>

      {showSummary && (
        <Summary
          tasks={tasks}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      )}
    </>
  )
}

export default App;
