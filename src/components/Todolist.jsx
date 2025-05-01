const Todolist = ({ todos, onMarkAsDone }) => {
   
    return (
      <div>
        <h2>Todo List</h2>
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>
              {todo} 
              <button onClick={() => onMarkAsDone(todo)}>Mark as Done</button>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  export default Todolist;  