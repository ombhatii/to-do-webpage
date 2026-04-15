function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") return;

    let time = new Date().toLocaleString();

    let li = createTaskElement(taskText, time);
    document.getElementById("pendingList").appendChild(li);

    input.value = "";
}

function createTaskElement(text, time) {
    let li = document.createElement("li");

    let content = document.createElement("div");
    content.innerHTML = `<strong>${text}</strong><br><small>Added: ${time}</small>`;

    let actions = document.createElement("div");
    actions.className = "task-actions";

    // Complete button
    let completeBtn = document.createElement("button");
    completeBtn.innerText = "✔";
    completeBtn.onclick = function() {
        moveToCompleted(li, text);
    };

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.onclick = function() {
        li.remove();
    };

    // Edit button
    let editBtn = document.createElement("button");
    editBtn.innerText = "✏";
    editBtn.onclick = function() {
        let newText = prompt("Edit task:", text);
        if (newText) {
            content.innerHTML = `<strong>${newText}</strong><br><small>Edited</small>`;
        }
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(content);
    li.appendChild(actions);

    return li;
}

function moveToCompleted(li, text) {
    let time = new Date().toLocaleString();

    li.innerHTML = `<strong>${text}</strong><br><small>Completed: ${time}</small>`;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("completedList").appendChild(li);
}