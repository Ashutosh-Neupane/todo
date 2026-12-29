import "./App.css";
import { useState, useEffect } from "react";
import Todolist from "./components/Todolist";
import Donelist from "./components/Donelist";
import Addtodo from "./components/Addtodo";

function App() {
  const getTodos = () => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    return [];
  };

  const getDoneTodos = () => {
    const savedDoneTodos = localStorage.getItem("doneTodos");
    if (savedDoneTodos) {
      return JSON.parse(savedDoneTodos);
    }
    return [];
  };

  const [todos, setTodos] = useState(getTodos);
  const [doneTodos, setDoneTodos] = useState(getDoneTodos);

  const addTodo = (newTodo) => {
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  const markTodoAsDone = (todoToMark) => {
    const updatedTodos = todos.filter((todo) => todo !== todoToMark);

    // Using functional update for doneTodos to ensure we use the latest state
    setDoneTodos((prevDoneTodos) => {
      const updatedDoneTodos = [...prevDoneTodos, todoToMark];
      localStorage.setItem("doneTodos", JSON.stringify(updatedDoneTodos));
      return updatedDoneTodos;
    });

    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("doneTodos", JSON.stringify(doneTodos));
  }, [todos, doneTodos]);

  // Log the updated doneTodos after the state changes
  useEffect(() => {
    console.log("Updated doneTodos:", doneTodos);
  }, [doneTodos]);

  return (
    <>
      <header>
        <h1 className="title">To do app</h1>
        <Addtodo setTodos={addTodo} />
      </header>
      <main>
        <Todolist todos={todos} onMarkAsDone={markTodoAsDone} />
        <Donelist doneTodos={doneTodos} />
      </main>
      <footer></footer>
    </>
  );
}

export default App;
