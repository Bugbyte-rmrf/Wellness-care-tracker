import { Test, TestingModule } from '@nestjs/testing';
import { SupportRequestsController } from './support-requests.controller.js';
import { SupportRequestsService } from './support-requests.service.js';

describe('SupportRequestsController', () => {
  let controller: SupportRequestsController;
  let supportRequestsService: { findMyRequests: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    supportRequestsService = { findMyRequests: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SupportRequestsController],
      providers: [{ provide: SupportRequestsService, useValue: supportRequestsService }],
    }).compile();

    controller = module.get<SupportRequestsController>(SupportRequestsController);
  });

  it('returns requests for the authenticated user', async () => {
    const requests = [{ id: 'request-1' }];
    supportRequestsService.findMyRequests.mockResolvedValue(requests);

    await expect(controller.findMyRequests({ user: { id: 'user-1' } })).resolves.toBe(requests);
    expect(supportRequestsService.findMyRequests).toHaveBeenCalledWith('user-1');
  });
});
