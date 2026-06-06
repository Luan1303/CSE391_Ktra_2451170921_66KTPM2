const form = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = taskName.value.trim();

    // Validate
    if (task === "") {
        error.textContent = "Tên Task không được để trống!";
        return;
    }

    if (task.length > 100) {
        error.textContent = "Tên Task không được vượt quá 100 ký tự!";
        return;
    }

    error.textContent = "";

    // Tạo task mới
    const newTask = document.createElement("div");

    newTask.classList.add("task-card");

    newTask.innerHTML = `
        <div>
            <p class="label">Task</p>
            <h3>${task}</h3>
        </div>

        <div>
            <p class="label">Priority</p>
            <p class="low">Low</p>
        </div>

        <div>
            <span class="status">To Do</span>
        </div>

        <div class="circle"></div>

        <div class="icon">✏️</div>
        <div class="icon delete">🗑️</div>
    `;

    taskList.appendChild(newTask);

    // Xóa nội dung ô nhập
    taskName.value = "";
});