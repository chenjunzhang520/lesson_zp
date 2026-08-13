import { getTodos } from '../api/todos';
import { useState, useEffect } from 'react';
function Todos() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    // IIFE 立即执行函数
    (async () => {
      const todos = await getTodos();
      setTodos(todos);
    })();
  }, []);
  return (
    <>
      Todos
    </>
  );
}

export default Todos;