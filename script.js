const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

// Add task function
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }
  tasks.push({ text: taskText, completed: false });
  renderTasks();
  taskInput.value = "";
}

// Toggle complete function
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Delete task function - only delete if completed
function deleteTask(index) {
  if (tasks[index].completed) {
    tasks.splice(index, 1);
    renderTasks();
  } else {
    alert("Mark the task as complete before deleting.");
  }
}

// Render tasks with DocumentFragment for performance
function renderTasks() {
  const fragment = document.createDocumentFragment();
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.toggle("completed", task.completed);

    const span = document.createElement("span");
    span.className = "task";
    span.textContent = task.text;

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete";
    completeBtn.textContent = task.completed ? "Undo" : "Complete";
    completeBtn.addEventListener("click", () => toggleComplete(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    fragment.appendChild(li);
  });
  taskList.appendChild(fragment);
}

// Event listener
addBtn.addEventListener("click", addTask);
