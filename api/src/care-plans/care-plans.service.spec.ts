import { Test, TestingModule } from '@nestjs/testing';
import { CarePlansService } from './care-plans.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('CarePlansService', () => {
  let service: CarePlansService;
  let prisma: { carePlan: { create: ReturnType<typeof vi.fn> } };

  beforeEach(async () => {
    prisma = { carePlan: { create: vi.fn() } };
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarePlansService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<CarePlansService>(CarePlansService);
  });

  it('creates a care plan for its owner with parsed dates', async () => {
    const plan = { id: 'plan-1', userId: 'user-1' };
    prisma.carePlan.create.mockResolvedValue(plan);

    await expect(service.create('user-1', {
      title: 'Daily routine',
      startDate: '2027-01-02',
      endDate: '2027-02-02',
    })).resolves.toBe(plan);
    expect(prisma.carePlan.create).toHaveBeenCalledWith({
      data: {
        title: 'Daily routine',
        description: undefined,
        startDate: new Date('2027-01-02'),
        endDate: new Date('2027-02-02'),
        userId: 'user-1',
      },
    });
  });
});
