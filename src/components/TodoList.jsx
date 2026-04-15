import TodoItem from './TodoItem';

const TodoList = ({ tasks, toggleTask, deleteTask, editTask }) => {
  if (tasks.length === 0) {
    return <div className="empty-message">Nenhuma tarefa encontrada. Que tal adicionar uma?</div>;
  }

  return (
    <ul className="todo-list">
      {tasks.map(task => (
        <TodoItem 
          key={task.id} 
          task={task} 
          toggleTask={toggleTask} 
          deleteTask={deleteTask} 
          editTask={editTask} 
        />
      ))}
    </ul>
  );
};

export default TodoList;
