import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('request-otp')
  requestOtp(@Body() req: { phoneNumber: string }) {
    return this.authService.requestOtp(req.phoneNumber);
  }

  @HttpCode(HttpStatus.OK)
  @Post('verify')
  verifyOtp(@Body() req: { phoneNumber: string; otp: string }) {
    return this.authService.verifyOtpAndLogin(req.phoneNumber, req.otp);
  }
}
