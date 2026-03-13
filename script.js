const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
  const taskText = inputBox.value.trim();

  if (taskText === "") {
    alert("Write something");
    return;
  }

  const listItem = document.createElement("li");
  listItem.textContent = taskText;

  const closeButton = document.createElement("span");
  closeButton.innerHTML = "\u00d7";

  listItem.appendChild(closeButton);
  listContainer.appendChild(listItem);

  inputBox.value = "";
  saveData();
}

listContainer.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("checked");
    saveData();
  } else if (event.target.tagName === "SPAN") {
    event.target.parentElement.remove();
    saveData();
  }
}, false);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
}

showTask();
