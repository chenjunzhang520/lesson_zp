import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  // 给controller 层 一个交代
  getHello(): string {
    return 'Hello World!';
  }
}
