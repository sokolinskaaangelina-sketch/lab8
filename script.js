document.addEventListener("DOMContentLoaded", function () {
  let taskInput = document.getElementById("taskInput");
  let addTaskBtn = document.getElementById("addTaskBtn");
  let taskList = document.getElementById("taskList");

  let filterAll = document.getElementById("filterAll");
  let filterCompleted = document.getElementById("filterCompleted");
  let filterUncompleted = document.getElementById("filterUncompleted");

 
  let currentFilter = "all";

  
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

 
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  
  function updateActiveFilterButton() {
    filterAll.classList.remove("active");
    filterCompleted.classList.remove("active");
    filterUncompleted.classList.remove("active");

    if (currentFilter === "all") {
      filterAll.classList.add("active");
    } else if (currentFilter === "completed") {
      filterCompleted.classList.add("active");
    } else if (currentFilter === "uncompleted") {
      filterUncompleted.classList.add("active");
    }
  }

  
  function renderTasks() {
    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
      let task = tasks[i];

     
      if (currentFilter === "completed" && !task.completed) {
        continue;
      }
      if (currentFilter === "uncompleted" && task.completed) {
        continue;
      }

      let li = document.createElement("li");
      li.textContent = task.text;

      if (task.completed) {
        li.classList.add("completed");
      }

      
      li.addEventListener("click", function () {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
      });

      
      let deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Удалить";

      deleteBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        tasks.splice(i, 1);
        saveTasks();
        renderTasks();
      });

      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    }

    updateActiveFilterButton();
  }

  
  addTaskBtn.addEventListener("click", function () {
    let text = taskInput.value.trim();
    if (text === "") {
      return;
    }

    tasks.push({
      text: text,
      completed: false
    });

    saveTasks();
    renderTasks();
    taskInput.value = "";
  });

  
  filterAll.addEventListener("click", function () {
    currentFilter = "all";
    renderTasks();
  });

  filterCompleted.addEventListener("click", function () {
    currentFilter = "completed";
    renderTasks();
  });

  filterUncompleted.addEventListener("click", function () {
    currentFilter = "uncompleted";
    renderTasks();
  });

  
  renderTasks();
});
