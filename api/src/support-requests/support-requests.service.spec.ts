import { Test, TestingModule } from '@nestjs/testing';
import { SupportRequestsService } from './support-requests.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('SupportRequestsService', () => {
  let service: SupportRequestsService;
  let prisma: { supportRequest: { create: ReturnType<typeof vi.fn> } };

  beforeEach(async () => {
    prisma = { supportRequest: { create: vi.fn() } };
    const module: TestingModule = await Test.createTestingModule({
      providers: [SupportRequestsService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<SupportRequestsService>(SupportRequestsService);
  });

  it('creates a support request for the authenticated user', async () => {
    const request = { id: 'request-1', userId: 'user-1', status: 'OPEN' };
    prisma.supportRequest.create.mockResolvedValue(request);

    await expect(service.create('user-1', {
      subject: 'Wellness help',
      message: 'Please share some guidance.',
    })).resolves.toBe(request);
    expect(prisma.supportRequest.create).toHaveBeenCalledWith({
      data: {
        subject: 'Wellness help',
        message: 'Please share some guidance.',
        userId: 'user-1',
      },
    });
  });
});
