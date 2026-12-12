// ---------- State ----------
var STORAGE_KEY = "tasks";
var tasks = load();
var filter = "all";

// ---------- DOM ----------
var list = document.getElementById("list");
var form = document.getElementById("form");
var input = document.getElementById("text");
var countEl = document.getElementById("count");
var emptyEl = document.getElementById("empty");
var filtersEl = document.getElementById("filters");
var clearBtn = document.getElementById("clear");

// ---------- Storage ----------
function load() {
  try {
    var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return []; // corrupted or unavailable storage never breaks the page
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.warn("Could not save tasks:", e);
  }
}

// ---------- Render ----------
function visibleTasks() {
  return tasks.filter(function (t) {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });
}

function render() {
  list.innerHTML = "";

  var shown = visibleTasks();
  shown.forEach(function (t) {
    var li = document.createElement("li");
    li.dataset.id = t.id;
    li.className = t.done ? "done" : "";

    var box = document.createElement("input");
    box.type = "checkbox";
    box.checked = t.done;
    box.dataset.action = "toggle";
    box.setAttribute("aria-label", "Mark complete: " + t.text);

    var label = document.createElement("span");
    label.textContent = t.text; // textContent is safe against injected HTML

    var del = document.createElement("button");
    del.type = "button";
    del.textContent = "Delete";
    del.dataset.action = "delete";

    li.append(box, label, del);
    list.append(li);
  });

  var messages = {
    all: "No tasks yet. Add your first one above.",
    active: "Nothing left to do.",
    done: "No completed tasks yet."
  };
  emptyEl.hidden = shown.length > 0;
  emptyEl.textContent = messages[filter];

  var left = tasks.filter(function (t) { return !t.done; }).length;
  countEl.textContent = left + (left === 1 ? " task left" : " tasks left");

  clearBtn.hidden = !tasks.some(function (t) { return t.done; });

  filtersEl.querySelectorAll("button").forEach(function (b) {
    b.classList.toggle("active", b.dataset.filter === filter);
  });
}

// ---------- Events ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  save();
  render();
});

// Event delegation: one listener handles every checkbox and delete button
list.addEventListener("click", function (e) {
  var action = e.target.dataset.action;
  if (!action) return;
  var id = Number(e.target.closest("li").dataset.id);

  if (action === "delete") {
    tasks = tasks.filter(function (t) { return t.id !== id; });
  }
  if (action === "toggle") {
    tasks.forEach(function (t) { if (t.id === id) t.done = !t.done; });
  }
  save();
  render();
});

filtersEl.addEventListener("click", function (e) {
  if (!e.target.dataset.filter) return;
  filter = e.target.dataset.filter;
  render();
});

clearBtn.addEventListener("click", function () {
  tasks = tasks.filter(function (t) { return !t.done; });
  save();
  render();
});

// ---------- Start ----------
render();
