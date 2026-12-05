import { IsEnum } from 'class-validator';
import { SupportStatus } from '../../generated/prisma/client.js';

export class UpdateSupportRequestDto {
  @IsEnum(SupportStatus)
  status: SupportStatus;
}
