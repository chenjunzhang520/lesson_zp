import {
  useRef,
  useEffect,
  useState
} from 'react';

// const App = () => {
//   const [count, setCount] = useState(0);
//   // ref 对象引用 null 初始的时候
//   // 未来它会引用的 
//   console.log('------------------');
//   const inputRef = useRef(null);
//   console.log(inputRef.current);
//   useEffect(() => {
//     console.log(inputRef.current);
//     // 自动聚焦
//     inputRef.current.focus()
//   }, [])
//   return (
//     <>
//       {/* 把用户当小白，前端的职责就是打造良好的用户体验
//       挂载后直接focus input，不用点一下 
//       autoFocus 属性
//       react 如何持有一个dom 节点对象
//       */}
      
//       <input 
//       type="text" 
//       // autoFocus 自动聚焦
//       placeholder="请输入用户名"
//       ref={inputRef}
//        />
//       <p>当前计数: {count}</p>
//       <button onClick={() => setCount(count + 1)}>增加</button>
//     </>
//   )
// }

const App = () => {
  const numRef = useRef(0);  // 引用一个值
  const [, forceRender] = useState(0); // 响应式
  console.log(numRef.current);
  return (
    <>
       <button onClick={() =>{numRef.current += 1; forceRender(numRef.current);}}>{numRef.current}</button>
    </>
  )
}

export default App
