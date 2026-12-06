import { Test, TestingModule } from '@nestjs/testing';
import { ResourcesService } from './resources.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('ResourcesService', () => {
  let service: ResourcesService;
  let prisma: { resource: { findUniqueOrThrow: ReturnType<typeof vi.fn> } };

  beforeEach(async () => {
    prisma = { resource: { findUniqueOrThrow: vi.fn() } };
    const module: TestingModule = await Test.createTestingModule({
      providers: [ResourcesService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<ResourcesService>(ResourcesService);
  });

  it('finds a resource by id', async () => {
    const resource = { id: 'resource-1', title: 'Wellness' };
    prisma.resource.findUniqueOrThrow.mockResolvedValue(resource);

    await expect(service.findOne('resource-1')).resolves.toBe(resource);
    expect(prisma.resource.findUniqueOrThrow).toHaveBeenCalledWith({
      where: { id: 'resource-1' },
    });
  });
});
