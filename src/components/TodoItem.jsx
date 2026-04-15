import { useState } from 'react';

const TodoItem = ({ task, toggleTask, deleteTask, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.text);

  const handleEdit = (e) => {
    e.preventDefault();
    if (!editValue.trim()) return;
    editTask(task.id, editValue);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <form onSubmit={handleEdit} className="edit-form">
          <input 
            type="text" 
            className="todo-input edit-input"
            value={editValue} 
            onChange={(e) => setEditValue(e.target.value)}
            autoFocus
          />
          <div className="btn-group">
            <button type="submit" className="btn-save">Salvar</button>
            <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>Cancelar</button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content" onClick={() => toggleTask(task.id)}>
        <input 
          type="checkbox" 
          checked={task.completed} 
          readOnly
          className="todo-checkbox"
        />
        <span className="task-text">{task.text}</span>
      </div>
      <div className="btn-group">
        <button className="btn-edit" onClick={() => setIsEditing(true)}>Editar</button>
        <button className="btn-delete" onClick={() => deleteTask(task.id)}>Excluir</button>
      </div>
    </li>
  );
};

export default TodoItem;
