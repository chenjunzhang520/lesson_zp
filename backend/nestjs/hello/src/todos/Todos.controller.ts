import {
    Controller,
    Get,
    Param,
    Post,
    Body,
    Delete,
    Patch,
} from '@nestjs/common';
import { TodosService } from './Todos.service';
import { type Todo } from './Todos.service';

@Controller('todos')
export class TodosController {
    constructor(private readonly todosService: TodosService) {}
    @Get()
    findAll(): Todo[] {
        // /todos
        console.log('./todos controller');
        // 怎么找到service? import  new 实例化
        return this.todosService.findAll();
    }
    @Get(':id')
    findOne(@Param('id') id: number): Todo {
        console.log(id);
        return this.todosService.findOne(Number(id));
    }
    @Post()
    create(@Body('title') title: string): Todo {
        return this.todosService.create(title);
    }
    @Delete(':id')
    remove(@Param('id') id: number): { message: string } {
        this.todosService.remove(Number(id));
        return {message: `Todo ${id} 删除成功`};
    }
    // patch
    @Patch(':id') 
    update(
        @Param('id') id: number,
        @Body() patch: Partial<Todo>,
    ) : Todo {
        return this.todosService.update(Number(id), patch);
    }
}