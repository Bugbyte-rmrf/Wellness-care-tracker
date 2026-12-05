import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { BookingStatus } from '../generated/prisma/client.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a new booking
  async create(userId: string, data: CreateBookingDto) {
    const sessionDate = new Date(data.sessionDate);

    // Prevent duplicate active bookings for the same user and date/time
    const existingBooking = await this.prisma.booking.findFirst({
      where: {
        userId,
        sessionDate,
        status: {
          not: BookingStatus.CANCELLED,
        },
      },
    });

    if (existingBooking) {
      throw new ConflictException(
        'You already have an active booking for this session.',
      );
    }

    return this.prisma.booking.create({
      data: {
        sessionDate,
        notes: data.notes,
        userId,
      },
    });
  }

  // Retrieve all bookings belonging to the logged-in user
  async findMyBookings(userId: string) {
    return this.prisma.booking.findMany({
      where: {
        userId,
      },
      orderBy: {
        sessionDate: 'asc',
      },
    });
  }

  // Retrieve all bookings for administrator management
  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        sessionDate: 'asc',
      },
    });
  }

  // Retrieve one booking belonging to a specific user
  async findOne(userId: string, id: string) {
    const booking = await this.prisma.booking.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }

  // Update a booking's status (administrator operation)
  async update(id: string, status: BookingStatus) {
    const booking = await this.prisma.booking.findUnique({
      where: {
        id,
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return this.prisma.booking.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });
  }

  // Cancel a booking belonging to the logged-in user
  async cancel(userId: string, id: string) {
    await this.findOne(userId, id);

    return this.prisma.booking.update({
      where: {
        id,
      },
      data: {
        status: BookingStatus.CANCELLED,
      },
    });
  }
}
