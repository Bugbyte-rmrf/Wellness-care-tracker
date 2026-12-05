import {
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';


import { ResourceCategory } from '../../generated/prisma/client.js';

export class CreateResourceDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description: string;

  @IsEnum(ResourceCategory)
  category: ResourceCategory;

  @IsString()
  @IsNotEmpty()
  content: string;
}
