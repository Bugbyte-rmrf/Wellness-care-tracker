import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';

import { SupportRequestsService } from './support-requests.service.js';
import { CreateSupportRequestDto } from './dto/create-support-request.dto.js';
import { UpdateSupportRequestDto } from './dto/update-support-request.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

@Controller('support-requests')
@UseGuards(JwtAuthGuard)
export class SupportRequestsController {
  constructor(
    private readonly supportRequestsService: SupportRequestsService,
  ) {}

  // User: Create a support request
  @Post()
  create(
    @Request() req: any,
    @Body() data: CreateSupportRequestDto,
  ) {
    return this.supportRequestsService.create(
      req.user.id,
      data,
    );
  }

  // User: View their own support requests
  @Get('my')
  findMyRequests(@Request() req: any) {
    return this.supportRequestsService.findMyRequests(
      req.user.id,
    );
  }

  // Admin: View all support requests
  @Get()
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  findAll() {
    return this.supportRequestsService.findAll();
  }

  // User: View one of their own requests
  @Get(':id')
  findOne(
    @Request() req: any,
    @Param('id') id: string,
  ) {
    return this.supportRequestsService.findOne(
      req.user.id,
      id,
    );
  }

  // Admin: Update a support request's status
  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  updateStatus(
    @Param('id') id: string,
    @Body() data: UpdateSupportRequestDto,
  ) {
    return this.supportRequestsService.updateStatus(
      id,
      data.status,
    );
  }

  // Admin: Update status using the shorter endpoint path
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  updateStatusAlias(
    @Param('id') id: string,
    @Body() data: UpdateSupportRequestDto,
  ) {
    return this.supportRequestsService.updateStatus(
      id,
      data.status,
    );
  }
}
