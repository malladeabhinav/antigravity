export async function getGSDTasks(goal) {
  if (!goal) return { tasks: [] };

  // Simple planner logic
  const tasks = [
    `Understand requirements for: ${goal}`,
    "Create project structure",
    "Design UI components",
    "Implement core functionality",
    "Test and debug",
    "Deploy the application"
  ];

  return { tasks };
}
