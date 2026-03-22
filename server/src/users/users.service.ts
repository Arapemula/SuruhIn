import { Injectable, NotFoundException } from '@common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, KycStatus } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findOneByPhone(phoneNumber: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { phoneNumber } });
  }

  async findOneById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async createOrUpdateByPhone(phoneNumber: string): Promise<User> {
    let user = await this.findOneByPhone(phoneNumber);
    if (!user) {
      user = this.usersRepository.create({ phoneNumber });
      await this.usersRepository.save(user);
    }
    return user;
  }

  async toggleMode(id: string): Promise<User> {
    const user = await this.findOneById(id);
    user.currentMode = user.currentMode === 'TASKER' ? 'RUNNER' : 'TASKER';
    return this.usersRepository.save(user);
  }

  async updateKyc(id: string, idCardPhotoUrl: string): Promise<User> {
    const user = await this.findOneById(id);
    user.idCardPhotoUrl = idCardPhotoUrl;
    user.kycStatus = KycStatus.PENDING; // Needs admin approval
    return this.usersRepository.save(user);
  }
}
