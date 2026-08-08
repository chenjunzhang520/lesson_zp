import { 
    useState 
} from 'react'
// 受控组件 (响应式状态控制input)
// 收集用户的输入

function ControlledInput () {
  const [value, setValue] = useState('')
  return (
    <>
      <h1>ControlledInput</h1>
      <input 
      type="text"
      value={value}
      onChange={e => setValue(e.target.value)}
      />
    </>
  )
}
export default ControlledInput