import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      global: true, // 어디서든 이 JWT 모듈을 쓸 수 있게 합니다.
      secret: 'my-super-secret-key-1234!', // 실무에서는 반드시 .env 파일에 숨겨야 합니다!
      signOptions: { expiresIn: '1h' }, // 토큰 유효기간 (1시간)
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
