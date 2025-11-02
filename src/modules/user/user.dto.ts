import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsStrongPassword,
  Length,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import { IsMatch } from 'src/common/decorators/user.decorator';
import { userGender } from 'src/common/enums';

export class signUpDto {
  @IsString()
  @Length(3, 15)
  @IsNotEmpty()
  @ValidateIf((data: signUpDto) => Boolean(!data.userName))
  fName: string;

  @IsString()
  @Length(3, 15)
  @IsNotEmpty()
  @ValidateIf((data: signUpDto) => Boolean(!data.userName))
  lName: string;

  @IsString()
  @Length(3, 25)
  @IsNotEmpty()
  @ValidateIf((data: signUpDto) => Boolean(!data.fName && !data.lName))
  userName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNumber()
  @Min(18)
  @Max(60)
  @IsNotEmpty()
  age: number;

  @IsStrongPassword()
  @IsNotEmpty()
  password: string;

  @IsEnum(userGender)
  @IsOptional()
  gender: string;

  @IsMatch(['password'])
  @ValidateIf((data: signUpDto) => {
    return Boolean(data.password);
  })
  cPassword: string;
}
