import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    // 相应什么内容给用户? 交给service 层
    // this -> Module
    return this.appService.getHello();
  }
}
