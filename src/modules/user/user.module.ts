import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { otpModel, userModel } from 'src/DB/models';
import { OtpRepo, UserRepo } from 'src/DB';

@Module({
  imports: [userModel, otpModel],
  controllers: [UserController],
  providers: [UserService, UserRepo, OtpRepo],
})
export class UserModule {
  constructor() {}
}
