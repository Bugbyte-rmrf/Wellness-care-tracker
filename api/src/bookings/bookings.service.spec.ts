import { Test, TestingModule } from '@nestjs/testing';
import { BookingsService } from './bookings.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ConflictException } from '@nestjs/common';

describe('BookingsService', () => {
  let service: BookingsService;
  let prisma: { booking: { findFirst: ReturnType<typeof vi.fn>; create: ReturnType<typeof vi.fn> } };

  beforeEach(async () => {
    prisma = {
      booking: {
        findFirst: vi.fn(),
        create: vi.fn(),
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [BookingsService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  it('rejects a duplicate active booking for the same session', async () => {
    prisma.booking.findFirst.mockResolvedValue({ id: 'existing-booking' });

    await expect(service.create('user-1', {
      sessionDate: '2027-01-15T13:00:00.000Z',
    })).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.booking.create).not.toHaveBeenCalled();
  });
});
