console.log("TO-DO_LIST");
const addbtn = document.querySelector(".btn");
const input = document.getElementById("taskInput");
const taskList = document.getElementById("Tasklist");

function addTask() {
  const taskText = input.value.trim();

  if (taskText == "") return;
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("task");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("check");

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = taskText;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("editBtn");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("deleteBtn");

  taskDiv.appendChild(checkbox);
  taskDiv.appendChild(span);
  taskDiv.appendChild(editBtn);
  taskDiv.appendChild(deleteBtn);
  taskList.appendChild(taskDiv);

  input.value = "";

  checkbox.addEventListener("click", () => {
    span.classList.toggle("completed");
  });

  editBtn.addEventListener("click", () => {
    if (editBtn.textContent === "Edit") {
      input.value = span.textContent;
      span.textContent = "";
      editBtn.textContent = "Save";
    } else {
      span.textContent = input.value.trim();
      input.value = "";
      editBtn.textContent = "Edit";
    }
  });

  deleteBtn.addEventListener("click", () => {
    taskDiv.remove();
  });
}

addbtn.addEventListener("click", () => {
  addTask();
});

document.getElementById("showCompleted").addEventListener("click", () => {
  const tasks = document.querySelectorAll(".task");

  tasks.forEach((task) => {
    const checkbox = task.querySelector(".check");

    if (!checkbox.checked) {
      task.style.display = "none";
    } else {
      task.style.display = "flex";
    }
  });
});

document.getElementById("showAll").addEventListener("click", () => {
  const tasks = document.querySelectorAll(".task");

  tasks.forEach((task) => {
    task.style.display = "flex";
  });
});

document.getElementById("clearCompleted").addEventListener("click", () => {
  const tasks = document.querySelectorAll(".task");

  tasks.forEach((task) => {
    const checkbox = task.querySelector(".check");

    if (checkbox.checked) {
      task.remove();
    }
  });
});
