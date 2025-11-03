const taskInput = document.getElementById("t1");
const addBtn = document.getElementById("btn1");
const taskTableBody = document.getElementById("tasktableBody");

addBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    addTask(taskText);
    taskInput.value = "";
  }
});

function addTask(text) {
  const row = document.createElement("tr");

  const doneCell = document.createElement("td");
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.addEventListener("change", function () {
    row.classList.toggle("done");
  });
  doneCell.appendChild(checkBox);

  const taskCell = document.createElement("td");
  taskCell.innerText = text;

  const deleteCell = document.createElement("td");
  const deleteIcon = document.createElement("span");
  deleteIcon.innerHTML = "x";
  deleteIcon.className = "delete-btn";
  deleteIcon.addEventListener("click", function () {
    if (confirm("Are you sure you want to delete this task?")) {
      taskTableBody.removeChild(row);
    }
  });
  deleteCell.appendChild(deleteIcon);

  row.appendChild(doneCell);
  row.appendChild(taskCell);
  row.appendChild(deleteCell);
  taskTableBody.appendChild(row);
}
