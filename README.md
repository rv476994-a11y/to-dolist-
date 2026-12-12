# Interactive To-Do List with LocalStorage

## Run it
Open the folder in VS Code and start it with the Live Server extension (or just open `index.html`).

## Features
- Add tasks (button or Enter key); empty text is ignored
- Mark tasks done / undo, delete tasks
- Filter: All, Active, Done
- "Clear completed" button and a remaining-tasks counter
- Tasks persist after reload

## How data is saved and loaded
All tasks live in one array, `tasks`, of objects like `{ id, text, done }`.
After every change, `save()` stores the array in localStorage with `JSON.stringify`.
At start-up, `load()` reads it back with `JSON.parse` inside a `try/catch`, so corrupted
data falls back to an empty list instead of breaking the page. The list is always rebuilt
by `render()` from the array, and user text is inserted with `textContent` (never `innerHTML`).
