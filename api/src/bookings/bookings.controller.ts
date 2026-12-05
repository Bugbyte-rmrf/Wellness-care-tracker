import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

import {
  BookingStatus,
  Role,
} from '../generated/prisma/client.js';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // Create a booking for the logged-in user
  @Post()
  create(@Req() req: any, @Body() createBookingDto: CreateBookingDto) {
    return this.bookingsService.create(
      req.user.id,
      createBookingDto,
    );
  }

  // Retrieve all bookings belonging to the logged-in user
  @Get()
  findMyBookings(@Req() req: any) {
    return this.bookingsService.findMyBookings(req.user.id);
  }

  // Retrieve all bookings for administrators
  @Get('admin/all')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  findAll() {
    return this.bookingsService.findAll();
  }

  // Retrieve one booking belonging to the logged-in user
  @Get(':id')
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.bookingsService.findOne(req.user.id, id);
  }

  // Update booking status (administrators only)
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  update(
    @Param('id') id: string,
    @Body() updateBookingDto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(
      id,
      updateBookingDto.status as BookingStatus,
    );
  }

  // Cancel a booking belonging to the logged-in user
  @Delete(':id')
  cancel(@Req() req: any, @Param('id') id: string) {
    return this.bookingsService.cancel(req.user.id, id);
  }
}

