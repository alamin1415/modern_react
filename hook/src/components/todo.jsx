import { useState } from 'react';

function Todo() {
  const [todo, setTodo] = useState('');
  const [dengourous, setDengourous] = useState('');

  const handleInput = e => {
    const inputvalu = e.target.value;
    setTodo(inputvalu);
    const den = inputvalu.includes('js')
      ? 'javascript is dengourous'
      : 'bad choice';
    setDengourous(den);
  };

  return (
    <div>
      <p>{todo}</p>
      <p>
        <textarea name="todo" value={todo} onChange={handleInput} />
      </p>

      <p>{dengourous || 'good choice'}</p>
    </div>
  );
}

export default Todo;
