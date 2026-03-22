import { Injectable, UnauthorizedException } from '@common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Mocking WhatsApp OTP generation
  async requestOtp(phoneNumber: string): Promise<{ success: boolean; message: string }> {
    // In production, integrate with WhatsApp API (e.g., Twilio, WATI)
    console.log(`[MOCK OTP] Sending 123456 to ${phoneNumber}`);
    return { success: true, message: 'OTP Sent via WhatsApp' };
  }

  // Verifying OTP and Logging in or Registering
  async verifyOtpAndLogin(phoneNumber: string, otp: string) {
    if (otp !== '123456') { // Mock verification
      throw new UnauthorizedException('Invalid OTP');
    }

    const user = await this.usersService.createOrUpdateByPhone(phoneNumber);
    const payload = { sub: user.id, phone: user.phoneNumber, mode: user.currentMode };
    
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: user
    };
  }
}
