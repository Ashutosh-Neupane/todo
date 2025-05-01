import React, { useRef } from "react";

const AddTodo = ({ setTodos }) => {
  const inputRef = useRef();

  const handleAddClick = () => {
    const todoText = inputRef.current.value.trim();
    if (todoText) {

      setTodos(todoText);
      inputRef.current.value = ""; // Clear the input field
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: ".51rem",
      }}
    >
      <input
        className="addTodo"
        type="text"
        ref={inputRef}
        placeholder="Add a new todo"
      />
      <button className="btn" onClick={handleAddClick}>
        Add Todo
      </button>
    </div>
  );
};

export default AddTodo;
