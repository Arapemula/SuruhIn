import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    requestOtp(req: {
        phoneNumber: string;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
    verifyOtp(req: {
        phoneNumber: string;
        otp: string;
    }): Promise<{
        access_token: string;
        user: import("../users/entities/user.entity").User;
    }>;
}
