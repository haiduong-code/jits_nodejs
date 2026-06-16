/**
 * Homework: TODO App
 * Day 1 - Bai tap ve nha
 *
 * Xay dung ung dung quan ly TODO chay tren terminal
 * Dung async/await cho tat ca operations (mo phong delay 200ms)
 */

const fs = require("fs").promises;
const path = require("path");

// ============================================================
// Data store (in-memory)
// ============================================================

let todos = [];
let nextId = 1;
const DATA_FILE = path.join(__dirname, "todos.json");

// Helper: mo phong async delay
const delay = (ms = 200) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================================
// Core functions
// ============================================================

/**
 * Them todo moi
 * @param {string} title - Tieu de todo
 * @param {"low"|"medium"|"high"} priority - Do uu tien
 * @returns {Promise<Object>} Todo vua tao
 */
async function addTodo(title, priority = "medium") {
  await delay();

  const validPriorities = ["low", "medium", "high"];
  const trimmedTitle = typeof title === "string" ? title.trim() : "";

  if (!trimmedTitle) {
    throw new Error("Title khong duoc rong");
  }

  if (!validPriorities.includes(priority)) {
    throw new Error("Priority phai la low, medium hoac high");
  }

  const todo = {
    id: nextId,
    title: trimmedTitle,
    priority,
    completed: false,
    createdAt: new Date(),
  };

  todos.push(todo);
  nextId += 1;
  await saveTodos();

  return todo;
}

/**
 * Danh dau todo da hoan thanh
 * @param {number} id
 * @returns {Promise<Object>} Todo da update
 */
async function completeTodo(id) {
  await delay();

  const todo = todos.find(item => item.id === id);

  if (!todo) {
    throw new Error(`Khong tim thay todo voi id ${id}`);
  }

  todo.completed = true;
  await saveTodos();

  return todo;
}

/**
 * Xoa todo
 * @param {number} id
 * @returns {Promise<boolean>} true neu xoa thanh cong
 */
async function deleteTodo(id) {
  await delay();

  const index = todos.findIndex(item => item.id === id);

  if (index === -1) {
    throw new Error(`Khong tim thay todo voi id ${id}`);
  }

  todos.splice(index, 1);
  await saveTodos();

  return true;
}

/**
 * Liet ke todos
 * @param {"all"|"active"|"completed"} filter
 * @returns {Promise<Array>} Danh sach todos
 */
async function listTodos(filter = "all") {
  await delay();

  if (filter === "all") {
    return todos;
  }

  if (filter === "active") {
    return todos.filter(todo => !todo.completed);
  }

  if (filter === "completed") {
    return todos.filter(todo => todo.completed);
  }

  throw new Error("Filter phai la all, active hoac completed");
}

/**
 * Tim kiem todos theo keyword trong title
 * @param {string} keyword
 * @returns {Promise<Array>} Danh sach todos khop
 */
async function searchTodos(keyword) {
  await delay();

  const normalizedKeyword = typeof keyword === "string" ? keyword.trim().toLowerCase() : "";

  if (!normalizedKeyword) {
    return [];
  }

  return todos.filter(todo => todo.title.toLowerCase().includes(normalizedKeyword));
}



// ============================================================
// Display helper
// ============================================================

function displayTodo(todo) {
  const status = todo.completed ? "[x]" : "[ ]";
  const priority = { low: "LOW ", medium: "MED ", high: "HIGH" }[todo.priority];
  console.log(`  ${status} [${priority}] #${todo.id} - ${todo.title}`);
}

// ============================================================
// Main - Demo chay thu cac chuc nang
// ============================================================

async function main() {
  console.log("=== TODO APP ===\n");

  await loadTodos();

  if (todos.length === 0) {
    // Them todos mau neu file todos.json chua co du lieu
    console.log("Adding todos...");
    await addTodo("Hoc JavaScript co ban", "high");
    await addTodo("Doc tai lieu Node.js", "high");
    await addTodo("Lam bai tap async/await", "medium");
    await addTodo("Setup VS Code extensions", "low");
    await addTodo("Push code len GitHub", "medium");
  } else {
    console.log(`Loaded ${todos.length} todos from todos.json`);
  }

  // Liet ke tat ca
  console.log("\nAll todos:");
  const all = await listTodos("all");
  all.forEach(displayTodo);

  // Hoan thanh mot todo
  console.log("\nCompleting todo #1...");
  await completeTodo(1);

  // Liet ke active
  console.log("\nActive todos:");
  const active = await listTodos("active");
  active.forEach(displayTodo);

  // Tim kiem
  console.log("\nSearch 'node':");
  const results = await searchTodos("node");
  results.forEach(displayTodo);

  // Xoa todo
  console.log("\nDeleting todo #4...");
  try {
    await deleteTodo(4);
  } catch (err) {
    console.log("Delete skipped:", err.message);
  }

  // Liet ke tat ca sau khi xoa
  console.log("\nAll todos after delete:");
  const remaining = await listTodos("all");
  remaining.forEach(displayTodo);

  // Test error handling
  console.log("\nTesting error handling...");
  try {
    await completeTodo(999);
  } catch (err) {
    console.log("Expected error:", err.message);
  }

  try {
    await addTodo("", "high");
  } catch (err) {
    console.log("Expected error:", err.message);
  }
}

main().catch(console.error);
// ============================================================
// BONUS: Luu/doc tu file JSON
// ============================================================

async function saveTodos() {
  await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2), "utf-8");
}

async function loadTodos() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    const savedTodos = JSON.parse(data);

    todos = Array.isArray(savedTodos) ? savedTodos : [];
    nextId = todos.length > 0 ? Math.max(...todos.map(todo => Number(todo.id) || 0)) + 1 : 1;
  } catch {
    todos = [];
    nextId = 1;
  }
}