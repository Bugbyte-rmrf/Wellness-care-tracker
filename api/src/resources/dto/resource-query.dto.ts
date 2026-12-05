import {
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { ResourceCategory } from '../../generated/prisma/client.js';

export class ResourceQueryDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @IsEnum(ResourceCategory)
  category?: ResourceCategory;
}
