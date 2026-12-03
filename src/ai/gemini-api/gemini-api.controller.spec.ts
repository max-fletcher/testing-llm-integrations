import { Test, TestingModule } from '@nestjs/testing';
import { GeminiApiController } from './gemini-api.controller.js';
import { GeminiApiService } from './gemini-api.service.js';

describe('GeminiApiController', () => {
  let controller: GeminiApiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeminiApiController],
      providers: [GeminiApiService],
    }).compile();

    controller = module.get<GeminiApiController>(GeminiApiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
