import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "./todo/todoSlice";
import "./TodoApp.css"; 

const TodoApp = () => {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-box">
        <h1 className="todo-title"> Todo App</h1>

        <div className="todo-input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add todo..."
            className="todo-input"
          />
          <button onClick={handleAdd} className="btn add-btn">
            Add
          </button>
        </div>

        <ul className="todo-list">
          {todos.length === 0 && (
            <p className="empty-text">No todos yet ✨</p>
          )}
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <span className={todo.completed ? "completed" : ""}>
                {todo.text}
              </span>
              <div className="btn-group">
                <button
                  onClick={() => dispatch(toggleTodo(todo.id))}
                  className={`btn ${todo.completed ? "undo-btn" : "complete-btn"}`}
                >
                  {todo.completed ? "Undo" : "Complete"}
                </button>
                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="btn delete-btn"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoApp;
