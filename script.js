let todos = JSON.parse(localStorage.getItem("todos")) || [];

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  todos.map((task,index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.done) li.classList.add("done");
    li.onclick = () => { todos[index].done = !todos[index].done; save(); };
    const del = document.createElement("button");
    del.textContent = "X";
    del.onclick = (e) => {
      e.stopPropagation();
      todos = todos.filter((_, idx) => idx !== index);
      save();
    };
    li.appendChild(del);
    list.appendChild(li);
  });
}

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
  render();
}

function addTask() {
  const input = document.getElementById("task");
  if (!input.value.trim()) return;
  todos.push({ text: input.value, done: false });
  input.value = "";
  save();
}

document.getElementById("add").onclick = addTask;

document.getElementById("task").addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

render();
