// ===== main.js — entry: giữ STATE + nối sự kiện =====
// Đây là nơi DUY NHẤT gán lại todos và filter.

// TODO R4: import những gì cần từ storage.js, todos.js, ui.js
import { loadTodos, saveTodos } from "./storage.js";
import {
  addTodo,
  getActive,
  removeTodo,
  toggleTodo,
} from "./todos.js";
import { render } from "./ui.js";

// TODO R4: state
let todos = loadTodos();
let filter = "all";

// TODO R4: querySelector các phần tử cần gắn sự kiện
//          + chuyển 4 addEventListener cũ sang đây
//          + mỗi chỗ đổi state: todos = ... → saveTodos(todos) → render(todos, filter)
const form = document.querySelector(".add-form");
const filterContainer = document.querySelector(".filter");
const input = document.querySelector("#name");
const deleteDoneBtn = document.querySelector(".delete-done");
const list = document.querySelector(".list");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  todos = addTodo(todos, input.value);
  saveTodos(todos);
  render(todos, filter);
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
    saveTodos(todos);
  } else if (deleteBtn) {
    todos = removeTodo(todos, itemId);
    saveTodos(todos);
  } else {
    return;
  }
  render(todos, filter);
});

deleteDoneBtn.addEventListener("click", (e) => {
  if (!e.target.closest(".delete-done")) return;
  todos = getActive(todos);
  saveTodos(todos);
  render(todos, filter);
});

filterContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filter = btn.dataset.filter;
  render(todos, filter);
});
// TODO R4: render lần đầu
render(todos, filter);
