export async function runRalphLoop(tasks) {
  const results = [];

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    results.push({
      task,
      status: "completed",
    });
  }

  return results;
}
