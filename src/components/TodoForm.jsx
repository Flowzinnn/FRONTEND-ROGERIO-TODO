import { useState } from 'react';

const TodoForm = ({ addTask }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    addTask(value);
    setValue('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="todo-input"
        placeholder="O que você precisa fazer?" 
        value={value} 
        onChange={(e) => setValue(e.target.value)} 
      />
      <button type="submit" className="btn-add">Adicionar</button>
    </form>
  );
};

export default TodoForm;
