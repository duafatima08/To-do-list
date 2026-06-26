let todoList = [
    "Complete School Work",
    "Practice JavaScript"
];

showList();

function addingTask() {

    let newTask = document.getElementById("task-input").value;

    if (newTask == "") {
        alert("Please Enter a Task!");
        return;
    }

    todoList.push(newTask);

    document.getElementById("task-input").value = "";

    showList();
}

function showList() {

    let deliveryBox = document.getElementById("list-container");

    deliveryBox.innerHTML = "";

    for (let i = 0; i < todoList.length; i++) {

        deliveryBox.innerHTML += `
        <div class="flex justify-between items-center bg-gray-100 p-3 rounded-lg mb-3">

            <div class="flex items-center gap-3">
                <input type="checkbox">
                <p>${todoList[i]}</p>
            </div>

            <div class="flex gap-2">

                <button onclick="editTask(${i})"
                    class="bg-blue-500 text-white px-3 py-1 rounded-lg">
                    Edit
                </button>

                <button onclick="deleteTask(${i})"
                    class="bg-red-500 text-white px-3 py-1 rounded-lg">
                    Delete
                </button>

            </div>

        </div>`;
    }
}

function deleteTask(index) {

    todoList.splice(index, 1);

    showList();
}

function editTask(index) {

    let updatedTask = prompt("Edit Task", todoList[index]);

    if (updatedTask != "" && updatedTask != null) {

        todoList[index] = updatedTask;

        showList();
    }
}