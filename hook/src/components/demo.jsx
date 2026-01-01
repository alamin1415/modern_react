import { useState } from 'react';

function Todo() {
  const [todo, setTodo] = useState('');

  const [warning, setwarning] = useState('');

  const handleInput = e => {
    const inputValue = e.target.value;
    const updateWarning = inputValue.includes('js')
      ? 'warning you are learning js'
      : null;

    setTodo(inputValue);
    setwarning(updateWarning);
  };

  return (
    <div>
      <div>
        <p>{todo}</p>
        <p>
          <textarea name="todo" value={todo} onChange={handleInput} />
        </p>

        <hr />

        <h2>{warning || 'Good choice'}</h2>
      </div>
    </div>
  );
}

export default Todo;
