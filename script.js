const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.classList.add("task");

        li.innerHTML = `
               <div class="task-left">
                <input 
                      type="checkbox" 
                    class="toggle"
                         data-id="${task.id}"
                    ${task.completed ? "checked" : ""}
                 >

                <span class="${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>
            </div>

            <div class="actions">
                <button class="edit" data-id="${task.id}">
                      Edit
                </button>

                <button class="delete" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

  addBtn.addEventListener("click", () => {
        const text = taskInput.value.trim();

    if (!text) return;

    tasks.push({
          id: Date.now(),
         text,
            completed: false
    });

    saveTasks();
    renderTasks();

      taskInput.value = "";
});

taskList.addEventListener("click", (e) => {
         const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("delete")) {
           tasks = tasks.filter(task => task.id !== id);

              saveTasks();
            renderTasks();
    }

    if (e.target.classList.contains("edit")) {
        const task = tasks.find(task => task.id === id);

        const updatedText = prompt(
               "Edit Task",
                   task.text
        );

        if (updatedText && updatedText.trim() !== "") {
            task.text = updatedText.trim();

                    saveTasks();
                      renderTasks();
        }
    }
}); 

taskList.addEventListener("change", (e) => {
  if (e.target.classList.contains("toggle")) {
          const id = Number(e.target.dataset.id);
  
        const task = tasks.find(task => task.id === id);

               task.completed = !task.completed;

                saveTasks();
                renderTasks();
    }
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
         renderTasks();
    });
});

    renderTasks();