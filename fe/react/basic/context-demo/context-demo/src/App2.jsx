import {
  useState
} from 'react';
import { ThemeContext } from './ThemeContext'
import Page from './components/Page'

// function App() {
//   return (
//     <>
//       <parent>
//         <child >
//           <GrandChild>
//             <GreatGrandChild></GreatGrandChild>
//           </GrandChild>
//         </child>
//       </parent>
//     </>
//   )
// }

function App() {
  const [theme, setTheme] = useState('light');
  return (
    // 上下文的提供者 容器
    // 并不是需要全局， 任何地方作为容器使用
    // 默认值 light 可以通过 value 来改变
    <ThemeContext.Provider value={theme}>
      <Page />
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>切换主题</button>
    </ThemeContext.Provider>
  )
}

export default App2