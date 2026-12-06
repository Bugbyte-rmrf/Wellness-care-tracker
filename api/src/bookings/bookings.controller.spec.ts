import { Test, TestingModule } from '@nestjs/testing';
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';

describe('BookingsController', () => {
  let controller: BookingsController;
  let bookingsService: { findMyBookings: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    bookingsService = { findMyBookings: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingsController],
      providers: [{ provide: BookingsService, useValue: bookingsService }],
    }).compile();

    controller = module.get<BookingsController>(BookingsController);
  });

  it('returns bookings for the authenticated user', async () => {
    const bookings = [{ id: 'booking-1' }];
    bookingsService.findMyBookings.mockResolvedValue(bookings);

    await expect(controller.findMyBookings({ user: { id: 'user-1' } })).resolves.toBe(bookings);
    expect(bookingsService.findMyBookings).toHaveBeenCalledWith('user-1');
  });
});
