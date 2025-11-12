// VARIABLES
let tasks = [];
const taskInput = document.querySelector('#taskInput');
const addTaskBtn = document.querySelector('#addTaskBtn');
const taskList = document.querySelector('#taskList');
const message = document.querySelector('#message');
const taskCount = document.querySelector('#taskCount');
const motivateBtn = document.querySelector('#motivateBtn');
const quoteDisplay = document.querySelector('#quoteDisplay');

// Array of motivational quotes
const quotes = [
  "You are capable of amazing things!",
  "Keep pushing forward 💪",
  "Small steps every day lead to big results.",
  "Don’t watch the clock—do what it does. Keep going!",
  "Success is the sum of small efforts repeated daily."
];

// FUNCTIONS

// Add a task
function addTask() {
  const taskText = taskInput.value.trim();

  // Conditional: prevent adding empty tasks
  if (taskText === '') {
    message.textContent = '⚠️ Please enter a task!';
    return;
  }

  message.textContent = '';
  tasks.push(taskText);
  taskInput.value = '';

  renderTasks();
}

// Remove a task
function removeTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Render the task list
function renderTasks() {
  taskList.innerHTML = '';

  // Loop through tasks array
  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement('li');
    li.textContent = tasks[i];

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => removeTask(i);

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  }

  // Display task count
  taskCount.textContent = `Total Tasks: ${tasks.length}`;
}

// Display a random motivational quote
function showMotivation() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteDisplay.textContent = quotes[randomIndex];
}

// EVENT LISTENERS
addTaskBtn.addEventListener('click', addTask);
motivateBtn.addEventListener('click', showMotivation);