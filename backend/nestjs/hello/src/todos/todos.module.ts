// Todos Module 的定义文件 
import { Module } from '@nestjs/common';
import { TodosController } from './Todos.controller';
import { TodosService } from './Todos.service';
// 大型后端框架，MVC  视图层 不可以直接去数据库查数据 
// View  Controller  Model
@Module({
    controllers: [TodosController],
    providers: [TodosService],
})
export class TodosModule {}