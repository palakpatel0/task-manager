import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function addTask(e) {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: title,
        description: description,
        completed: false
      }
    ]);

    setTitle("");
    setDescription("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Task Manager</h1>
          <p>Organize your work and stay productive</p>
        </div>
      </header>

      <main className="container">

        <div className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <strong>{tasks.length}</strong>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <strong>{pending}</strong>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <strong>{completed}</strong>
          </div>
        </div>

        <section className="card">
          <h2>Add New Task</h2>

          <form onSubmit={addTask}>
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">Add Task</button>
          </form>
        </section>

        <section className="card">
          <div className="section-title">
            <h2>My Tasks</h2>
            <span>{tasks.length} tasks</span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">?</div>
              <h3>No tasks yet</h3>
              <p>Add your first task above.</p>
            </div>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div
                  className={`task ${task.completed ? "completed" : ""}`}
                  key={task.id}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>

                    <span className={task.completed ? "done" : "pending"}>
                      {task.completed ? "Completed" : "Pending"}
                    </span>
                  </div>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default App;
