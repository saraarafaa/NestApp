import {
  MongooseModule,
  Prop,
  Schema,
  SchemaFactory,
  Virtual,
} from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Hash } from 'src/common';
import { userGender, userProvider, userRoles } from 'src/common/enums';
import type { HOtpDocument } from './otp.model';

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
  strictQuery: true,
})
export class User {
  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 20,
  })
  fName: string;
  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 20,
  })
  lName: string;
  @Virtual({
    get(this: User) {
      return `${this.fName} ${this.lName}`;
    },
    set(this: User, v: string) {
      this.fName = v.split(' ')[0];
      this.lName = v.split(' ')[1];
    },
  })
  userName: string;
  @Prop({
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string;
  @Prop({ type: String, required: true, trim: true })
  password: string;
  @Prop({ type: Number, min: 18, max: 60, required: true })
  age: number;
  @Prop({ type: Boolean })
  confirmed: boolean;
  @Prop({ type: String, enum: userGender, default: userGender.female })
  gender: userGender;
  @Prop({ type: String, enum: userRoles, default: userRoles.user })
  role: userRoles;
  @Prop({ type: String, enum: userProvider, default: userProvider.system })
  provider: userProvider;
  @Prop({ type: Date, default: Date.now })
  changeCredentials: Date;
  @Virtual()
  otp: HOtpDocument;
}

export const userSchema = SchemaFactory.createForClass(User);
export type HUserDocument = HydratedDocument<User>;

userSchema.virtual('otp', {
  ref: 'Otp',
  localField: '_id',
  foreignField: 'createdBy',
});

export const userModel = MongooseModule.forFeatureAsync([
  {
    name: User.name,
    useFactory: () => {
      userSchema.pre('save', async function (next) {
        if (this.isModified('password')) {
          this.password = await Hash(this.password);
        }
        next();
      });
      return userSchema;
    },
  },
]);
