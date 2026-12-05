
import {
  IsDateString,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateBookingDto {
  @IsDateString()
  sessionDate: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}
