// Feature idea: Automatically mark tasks done after 24 hours
function autoMarkDone(tasks) {
  const currentTime = new Date().getTime();
  return tasks.map(task => {
    if (!task.completed && currentTime - task.createdAt > 24 * 60 * 60 * 1000) {
      task.completed = true;
    }
    return task;
  });
}
