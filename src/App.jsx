import { useState } from "react";
import axios from "axios";
import { createTodo } from "./services/allApi";
import "./App.css";
import { Button } from "react-bootstrap";

function App() {
  const [task, setTask] = useState("");

  const addTask = async () => {
    try {
      let apiRes = await createTodo({ task });

      if (apiRes) {
        alert("task successfully added");
      }
    } catch (error) {
      alert("eror Occured");
    }
  };

  return (
    <div className="container">
      <h2>To-Do App</h2>

      <div className="input-box d-flex gap-3">
        <input
          type="text"
          className="form-control"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task..."
          style={{ padding: "8px", width: "250px" }}
        />
        <Button onClick={addTask} variant="primary" className="">
          Add
        </Button>
      </div>
    </div>
  );
}

export default App;
