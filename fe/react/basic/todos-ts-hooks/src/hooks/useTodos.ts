import {
    useState
} from 'react'
import type {
    Todo,
    FilterType
} from '../types/todo'

export function useTodos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [filter, setFilter] = useState<FilterType>('all');
    const addTodo = (text: string) => {
        if(!text.trim()) return;
        const newTodo: Todo = {
            id: Date.now().toString(),
            text: text.trim(),
            completed: false
        }
        // 传一个函数，拿到之前的状态
        setTodos((prevTodos) => [...prevTodos, newTodo]);
    }

    const toggleTodo = (id: string) => {
        setTodos(prev => prev.map((todo) => {
            if(todo.id === id) {
                return {
                    ...todo,
                    completed: !todo.completed
                }
            }
            return todo;
        }))
    }

    const deleteTodo = (id: string) => {
        setTodos(prev => prev.filter((todo) => todo.id !== id));
    }
    
    const clearCompleted = () => {
        setTodos(prev => prev.filter((todo) => !todo.completed));
    }

    // const filteredTodos = () => {

    // }
    
    return {
        todos,
        filter,
        addTodo,
        toggleTodo,
        deleteTodo,
        clearCompleted
    }
}