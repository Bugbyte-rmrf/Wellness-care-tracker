import { Test, TestingModule } from '@nestjs/testing';
import { CarePlansController } from './care-plans.controller.js';
import { CarePlansService } from './care-plans.service.js';

describe('CarePlansController', () => {
  let controller: CarePlansController;
  let carePlansService: { findAll: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    carePlansService = { findAll: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarePlansController],
      providers: [{ provide: CarePlansService, useValue: carePlansService }],
    }).compile();

    controller = module.get<CarePlansController>(CarePlansController);
  });

  it('returns the authenticated user care plans', async () => {
    const plans = [{ id: 'plan-1' }];
    carePlansService.findAll.mockResolvedValue(plans);

    await expect(controller.findAll({ user: { id: 'user-1' } })).resolves.toBe(plans);
    expect(carePlansService.findAll).toHaveBeenCalledWith('user-1');
  });
});
