import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    findOneByPhone(phoneNumber: string): Promise<User | null>;
    findOneById(id: string): Promise<User>;
    createOrUpdateByPhone(phoneNumber: string): Promise<User>;
    toggleMode(id: string): Promise<User>;
    updateKyc(id: string, idCardPhotoUrl: string): Promise<User>;
}
