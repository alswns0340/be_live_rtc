import { Controller, Get } from '@nestjs/common';
// import { AppService } from './app.service';

@Controller()
export class AppController {
  // ✨ 쿠키도, 데이터도 필요 없는 가장 단순한 GET 요청
  @Get('ping')
  ping() {
    return { message: 'pong!' };
  }
}
