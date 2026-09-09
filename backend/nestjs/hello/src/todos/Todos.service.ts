import {
    Injectable,  // 可以被自动注入
    NotFoundException,
} from '@nestjs/common';


export interface Todo {
    id: number;
    title: string;
    completed: boolean;
}
let todos: Todo[] = [
    {id: 1, title: '学习nestjs', completed: false},
    {id: 2, title: '学习前端', completed: false},
    {id: 3, title: '学习CRUD', completed: true},
];

let nextID = 4;

@Injectable()
export class TodosService {
    findAll(): Todo[] {
        return todos;
    }
    findOne(id: number): Todo {
        const todo = todos.find(t => t.id === id);
        // 后端业务严谨稳定 容错模块
        if (!todo) {
            throw new NotFoundException(`Todo ${id} 不存在`);
        }
        return todo;
    }
    create(title: string): Todo {
        const todo: Todo = {id: nextID++, title, completed: false};
        todos.push(todo);
        return todo;
    }
    remove(id: number): void {
        const index = todos.findIndex(t => t.id === id);
        if (index === -1) throw new NotFoundException(`Todo ${id} 不存在`);
        todos.splice(index, 1);
    }
    update(id: number, patch: Partial<Todo>): Todo {
        const todo = this.findOne(id);
        Object.assign(todo, patch);
        return todo;
    }
}
