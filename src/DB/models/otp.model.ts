import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { otpTypeEnum } from 'src/common';

@Schema({ timestamps: true })
export class Otp {
  @Prop({ required: true, type: String })
  code: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ type: Date, required: true })
  expireAt: Date;

  @Prop({ required: true, type: String, enum: otpTypeEnum })
  type: otpTypeEnum;
}

export const otpSchema = SchemaFactory.createForClass(Otp);
export type HOtpDocument = HydratedDocument<Otp>;
otpSchema.index({ expireAt: 1 }, { expireAfterSeconds: 60 });
export const otpModel = MongooseModule.forFeature([
  { name: Otp.name, schema: otpSchema },
]);
