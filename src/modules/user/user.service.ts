import {
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { signUpDto } from './user.dto';
import { OtpRepo, UserRepo } from 'src/DB';
import { emailTemplate, otpTypeEnum, sendEmail, userGender } from 'src/common';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepo: UserRepo,
    private readonly otpRepo: OtpRepo,
  ) {}

  async signUp(body: signUpDto) {
    const { fName, lName, userName, email, password, age, gender } = body;
    const userExists = await this.userRepo.findOne({ email });
    if (userExists) {
      throw new ConflictException('User Already exists');
    }

    const user = await this.userRepo.create({
      fName,
      lName,
      userName,
      email,
      password,
      age,
      gender: gender ? (gender as userGender) : userGender.female,
    });

    if (!user) throw new ForbiddenException('User Not Created');

    await sendEmail({
      to: email,
      subject: 'confirm email',
      html: emailTemplate('123456', 'confirmEmail'),
    });

    await this.otpRepo.create({
      code: '123456',
      type: otpTypeEnum.CONFIRM_EMAIL,
      createdBy: user._id,
      expireAt: new Date(Date.now() + 60 * 1000),
    });

    return user;
  }
}
