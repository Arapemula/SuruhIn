export declare enum KycStatus {
    NONE = "NONE",
    PENDING = "PENDING",
    VERIFIED = "VERIFIED",
    REJECTED = "REJECTED"
}
export declare class User {
    id: string;
    email: string;
    phoneNumber: string;
    fullName: string;
    currentMode: 'TASKER' | 'RUNNER';
    connects: number;
    walletBalance: number;
    kycStatus: KycStatus;
    idCardPhotoUrl: string;
    rating: number;
    totalReviews: number;
    createdAt: Date;
    updatedAt: Date;
}
