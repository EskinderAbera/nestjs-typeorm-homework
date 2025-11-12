import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';

describe('ProductsService', () => {
  let service: ProductsService;
  let repo: Repository<Product>;

  const mockRepo = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: getRepositoryToken(Product), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    repo = module.get<Repository<Product>>(getRepositoryToken(Product));
  });

  it('create should save product', async () => {
    mockRepo.create.mockReturnValue({ name: 'p', quantity: 1 });
    mockRepo.save.mockResolvedValue({ id: '1', name: 'p', quantity: 1 });
    const p = await service.create({ name: 'p', quantity: 1, description: 'd' });
    expect(p).toHaveProperty('id');
    expect(mockRepo.save).toHaveBeenCalled();
  });

  it('adjustQuantity should reject zero change', async () => {
    await expect(service.adjustQuantity({ productId: 'x', change: 0 })).rejects.toThrow(BadRequestException);
  });

});
