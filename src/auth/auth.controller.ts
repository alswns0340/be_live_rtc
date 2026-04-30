import { Controller, Post, Body, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: Record<string, any>, @Res() res: Response) {
    // 1. 서비스에서 토큰 받아오기
    console.log('로그인 시도:', body);
    const { access_token } = await this.authService.login(
      body.userId,
      body.password,
    );

    // 2. 응답에 HttpOnly 쿠키 세팅하기
    res.cookie('jwt', access_token, {
      httpOnly: true,
      secure: false, // 로컬이라 false
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60, // 1시간
    });
    // 3. 성공 메시지 반환
    return res.send({
      message: '로그인 성공',
      user: {
        username: '테스트유저',
      },
    });
  }
}
