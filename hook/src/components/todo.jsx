import { useState } from 'react';

function Todo() {
  const [todo, setTodo] = useState({
    title: '',
    body: '',
  });
  // const [dengourous, setDengourous] = useState('');

  // const handleInput = e => {
  //   const inputvalu = e.target.value;
  //   setTodo(...todo, inputvalu);

  //   // const den = inputvalu.includes('js')
  //   //   ? 'javascript is dengourous'
  //   //   : 'bad choice';
  //   // setDengourous(den);
  // };

  const { title, body } = todo;

  return (
    <div>
      <p>{title}</p>
      <p>
        <textarea
          name="todo"
          value={title}
          onChange={e => setTodo({ ...todo, title: e.target.value })}
        />
      </p>
      <hr />
      <p>
        <textarea
          name="todo"
          value={body}
          onChange={e => setTodo({ ...todo, body: e.target.value })}
        />
      </p>
      <p>{body}</p> 

      {/* <p>{dengourous || 'good choice'}</p> */}
    </div>
  );
}

export default Todo;
