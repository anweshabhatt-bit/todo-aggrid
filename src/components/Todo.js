import React, { useState } from "react";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";

function Todo({ addTask }) {
  const [task, setTask] = useState("");
  const [date, setDate] = useState(new Date());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    addTask({ task, date });
    setTask("");
    setDate(new Date());
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add your task"
          
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <DatePicker
          selected={date}
          onChange={(d) => d && setDate(d)}
        />
        <button type="submit">Add task</button>
      </form>
    </>
  );
}

export default Todo;
