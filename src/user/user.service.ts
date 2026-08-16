import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Request, Response } from 'express';

@Injectable()
export class UserService {

  constructor( 
    @InjectRepository(User)
      private userRepo: Repository<User>, ){}

      async findOne(email: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { email } });
  }
}
