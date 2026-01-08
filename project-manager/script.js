// 1. Drag and Drop Functions
function allowDrop(ev) {
    ev.preventDefault(); // Necessary to allow dropping
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
    ev.preventDefault();
    var data = ev.dataTransfer.getData("text");
    var draggedElement = document.getElementById(data);
    
    // Ensure we drop into the container, not inside another card
    if (ev.target.classList.contains('tasks-container')) {
        ev.target.appendChild(draggedElement);
    } else {
        // If dropped on a card, find the closest container
        ev.target.closest('.tasks-container').appendChild(draggedElement);
    }
}

// 2. Add New Task
function addTask(btnElement) {
    const taskText = prompt("Enter task name:");
    if (!taskText) return;

    const newCard = document.createElement('div');
    newCard.className = 'card';
    newCard.draggable = true;
    newCard.id = 'task-' + Date.now(); // Unique ID
    newCard.ondragstart = drag;
    
    newCard.innerHTML = `
        ${taskText} 
        <button class="delete-card-btn" onclick="removeTask(this)">&times;</button>
    `;

    // Append to the tasks-container above the button
    btnElement.previousElementSibling.appendChild(newCard);
}

// 3. Remove Task
function removeTask(btnElement) {
    btnElement.parentElement.remove();
}

// 4. Add New List
function addList() {
    const listName = prompt("Enter list title:");
    if (!listName) return;

    const board = document.getElementById('board');
    const addListBtn = document.querySelector('.add-list-main-btn');

    const newList = document.createElement('div');
    newList.className = 'list';
    newList.innerHTML = `
        <div class="list-header">
            ${listName} <button class="delete-list-btn" onclick="removeList(this)">&times;</button>
        </div>
        <div class="tasks-container" ondrop="drop(event)" ondragover="allowDrop(event)"></div>
        <button class="add-card-btn" onclick="addTask(this)">+ Add a card</button>
    `;

    board.insertBefore(newList, addListBtn);
}

// 5. Remove List
function removeList(btnElement) {
    if (confirm("Are you sure you want to delete this list?")) {
        btnElement.closest('.list').remove();
    }
}