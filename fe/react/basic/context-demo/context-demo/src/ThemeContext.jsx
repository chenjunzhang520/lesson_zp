// 将创建一个Theme 上下文
import {
    createContext  // 创建上下文
} from 'react'

export const ThemeContext = createContext({
    theme: 'light'
})