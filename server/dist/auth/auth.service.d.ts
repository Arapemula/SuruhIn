import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    requestOtp(phoneNumber: string): Promise<{
        success: boolean;
        message: string;
    }>;
    verifyOtpAndLogin(phoneNumber: string, otp: string): Promise<{
        access_token: string;
        user: import("../users/entities/user.entity").User;
    }>;
}
