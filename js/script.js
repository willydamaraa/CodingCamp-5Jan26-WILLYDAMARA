const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all");
const filterBtn = document.getElementById("filter-btn");

let showCompletedOnly = false;

form.addEventListener("submit", addTodo);
deleteAllBtn.addEventListener("click", deleteAllTodo);
filterBtn.addEventListener("click", filterTodo);

function addTodo(e) {
  e.preventDefault();

  if (todoInput.value === "" || dateInput.value === "") {
    alert("Task and date must be filled!");
    return;
  }

  removeEmptyRow();

  const tr = document.createElement("tr");
  tr.dataset.status = "active";

  tr.innerHTML = `
    <td>${todoInput.value}</td>
    <td>${dateInput.value}</td>
    <td class="status">Active</td>
    <td><button class="done-btn">✓</button></td>
  `;

  tr.querySelector(".done-btn").addEventListener("click", () => {
    if (tr.dataset.status === "active") {
      tr.dataset.status = "done";
      tr.classList.add("completed");
      tr.querySelector(".status").innerText = "Done";
    } else {
      tr.dataset.status = "active";
      tr.classList.remove("completed");
      tr.querySelector(".status").innerText = "Active";
    }
  });

  todoList.appendChild(tr);

  todoInput.value = "";
  dateInput.value = "";
}

function deleteAllTodo() {
  todoList.innerHTML = emptyRow();
}

function filterTodo() {
  const rows = todoList.querySelectorAll("tr");

  rows.forEach(row => {
    if (row.classList.contains("empty")) return;

    if (!showCompletedOnly) {
      row.style.display =
        row.dataset.status === "done" ? "" : "none";
    } else {
      row.style.display = "";
    }
  });

  showCompletedOnly = !showCompletedOnly;
}

function emptyRow() {
  return `<tr class="empty"><td colspan="4">No task found</td></tr>`;
}

function removeEmptyRow() {
  const empty = document.querySelector(".empty");
  if (empty) empty.remove();
}
