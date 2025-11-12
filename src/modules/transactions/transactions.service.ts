import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TransactionHistory } from './entities/transaction.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(TransactionHistory)
    private txRepo: Repository<TransactionHistory>,
  ) {}

  async list(params: { productId?: string; userId?: string; limit?: number; offset?: number }) {
    const { productId, userId, limit = 50, offset = 0 } = params;
    const qb = this.txRepo.createQueryBuilder('t').orderBy('t.createdAt', 'DESC').limit(limit).offset(offset);
    if (productId) qb.andWhere('t.productId = :productId', { productId });
    if (userId) qb.andWhere('t.userId = :userId', { userId });
    const [data, total] = await qb.getManyAndCount();
    return { data, meta: { total, limit, offset } };
  }
}
