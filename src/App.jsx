import { useState } from "react";
import { getGSDTasks } from "./gsdConnector";
import { runRalphLoop } from "./ralphLoop";

function App() {
  const [goal, setGoal] = useState("");
  const [tasks, setTasks] = useState([]);
  const [results, setResults] = useState([]);

  const planTasks = async () => {
    const result = await getGSDTasks(goal);
    const taskList = result.tasks || [];
    setTasks(taskList);

    const execution = await runRalphLoop(taskList);
    setResults(execution);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Antigravity + GSD Made By Abhinav Mallade</h1>

      <input
        type="text"
        placeholder="Enter your project goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <button onClick={planTasks} style={{ marginLeft: "10px" }}>
        Plan Tasks
      </button>

      <h2>Planned Tasks</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

      <h2>Execution Results</h2>
      <ul>
        {results.map((res, index) => (
          <li key={index}>
            {res.task} — {res.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
