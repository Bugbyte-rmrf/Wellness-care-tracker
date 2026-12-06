import { Test, TestingModule } from '@nestjs/testing';
import { ResourcesController } from './resources.controller.js';
import { ResourcesService } from './resources.service.js';

describe('ResourcesController', () => {
  let controller: ResourcesController;
  let resourcesService: { findOne: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    resourcesService = { findOne: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ResourcesController],
      providers: [{ provide: ResourcesService, useValue: resourcesService }],
    }).compile();

    controller = module.get<ResourcesController>(ResourcesController);
  });

  it('returns the requested resource from the service', async () => {
    const resource = { id: 'resource-1', title: 'Wellness' };
    resourcesService.findOne.mockResolvedValue(resource);

    await expect(controller.findOne('resource-1')).resolves.toBe(resource);
    expect(resourcesService.findOne).toHaveBeenCalledWith('resource-1');
  });
});
