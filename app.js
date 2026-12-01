const STORAGE_KEY = "todos";
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const save = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const form = document.querySelector(".add-form");
const list = document.querySelector(".list");
const filterContainer = document.querySelector(".filter");
const input = document.querySelector("#name");
const count = document.querySelector(".count");
const btns = document.querySelectorAll(".filter-btn");
const deleteDoneBtn = document.querySelector(".delete-done");
let filter = "all";

const render = () => {
  list.textContent = "";
  const filteredTodos = getFilteredTodos(todos, filter);

  btns.forEach((b) => b.classList.remove("selected"));
  count.textContent = `Còn ${getActive(todos).length} việc chưa xong!`;

  const btn = document.querySelector(`[data-filter="${filter}"]`);
  btn.classList.add("selected");

  if (getCompleted(todos).length > 0) {
    deleteDoneBtn.classList.remove("hidden");
  } else {
    deleteDoneBtn.classList.add("hidden");
  }

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkBox = document.createElement("input");
    const span = document.createElement("span");
    const deleteBtn = document.createElement("button");

    checkBox.type = "checkbox";
    checkBox.classList.add("checkbox");
    checkBox.checked = todo.done;
    if (todo.done) span.classList.add("done");
    span.textContent = todo.text;
    li.dataset.id = todo.id;
    deleteBtn.textContent = "Xóa";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.ariaLabel = `Xóa công việc ${todo.text}`;

    list.append(li);
    li.append(deleteBtn, label);
    label.append(checkBox, span);
  });
};

const getActive = (todos) => {
  return todos.filter((t) => !t.done);
};

const getCompleted = (todos) => {
  return todos.filter((t) => t.done);
};

const removeTodo = (todos, id) => {
  return todos.filter((o) => o.id !== id);
};

const toggleTodo = (todos, id) => {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
};

const addTodo = (todos, text) => {
  const trimmedText = text.trim();
  if (trimmedText === "") return todos;
  const newTodos = [
    ...todos,
    { id: Date.now(), text: trimmedText, done: false },
  ];
  return newTodos;
};

const getFilteredTodos = (todos, filter) => {
  if (filter === "all") return todos;
  if (filter === "active") return getActive(todos);
  if (filter === "completed") return getCompleted(todos);
  return todos;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  todos = addTodo(todos, input.value);
  save();
  render();
  input.value = "";
});

list.addEventListener("click", (e) => {
  const check = e.target.closest(".checkbox");
  const deleteBtn = e.target.closest(".delete-btn");
  const li = e.target.closest("li");
  if (!li) return;
  const itemId = Number(li.dataset.id);
  if (check) {
    todos = toggleTodo(todos, itemId);
  } else if (deleteBtn) {
    todos = removeTodo(todos, itemId);
  } else {
    return;
  }
  save();
  render();
});

deleteDoneBtn.addEventListener("click", (e) => {
  if (!e.target.closest(".delete-done")) return;
  todos = getActive(todos);
  save();
  render();
});

filterContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filter = btn.dataset.filter;
  render();
});

render();
