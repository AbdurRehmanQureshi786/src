import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login() {
    const user = { id: 1, email: 'user@test.com' };
    return this.authService.login(user);
  }
}
