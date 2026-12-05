import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';

import { CarePlansService } from './care-plans.service.js';
import { CreateCarePlanDto } from './dto/create-care-plan.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('care-plans')
@UseGuards(JwtAuthGuard)
export class CarePlansController {
  constructor(
    private readonly carePlansService: CarePlansService,
  ) {}

  // Create a care plan
  @Post()
  create(
    @Request() req: any,
    @Body() data: CreateCarePlanDto,
  ) {
    return this.carePlansService.create(
      req.user.id,
      data,
    );
  }

  // Get all care plans belonging to the logged-in user
  @Get()
  findAll(@Request() req: any) {
    return this.carePlansService.findAll(req.user.id);
  }

  // Get one care plan
  @Get(':id')
  findOne(
    @Request() req: any,
    @Param('id') id: string,
  ) {
    return this.carePlansService.findOne(
      req.user.id,
      id,
    );
  }

  // Update a care plan
  @Patch(':id')
  update(
    @Request() req: any,
    @Param('id') id: string,
    @Body() data: Partial<CreateCarePlanDto>,
  ) {
    return this.carePlansService.update(
      req.user.id,
      id,
      data,
    );
  }

  // Delete a care plan
  @Delete(':id')
  remove(
    @Request() req: any,
    @Param('id') id: string,
  ) {
    return this.carePlansService.remove(
      req.user.id,
      id,
    );
  }
}
