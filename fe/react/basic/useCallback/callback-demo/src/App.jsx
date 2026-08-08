import { 
  useState,
  memo
} from 'react'

function RegularChild({name}) {
  console.log('RegularChild render');
  return (
    <>
      <h1>RegularChild {name}</h1>
    </>
  )
}

const MemoChild = memo(({ name }) => {
  console.log('MemoChild 渲染了');
  return (
    <div>
      hello {name}
    </div>
  )
})

function App() {
  const [count, setCount] = useState(0)
  console.log('App render');
  const [name, setName] = useState('陈')
  return (
    <>
      <button onClick={() => setCount(count + 1)}>点击计数{count}</button>
      <button onClick={() => setName('张三')}>改变名字</button>
      <RegularChild name={name} />
      <MemoChild name={name} />
    </>
  )
}

export default App
