import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./entities/product.entity";
import { Repository } from "typeorm";
import { CreateProductDto } from "./dto/create-product.dto";
import { AppDataSource } from "../../data-source";
import { TransactionHistory } from "../transactions/entities/transaction.entity";

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepo: Repository<Product>
  ) {}

  async create(dto: CreateProductDto): Promise<Product[]> {
    const p = this.productsRepo.create(dto as any);
    return this.productsRepo.save(p);
  }

  async findOne(id: string): Promise<Product> {
    const p = await this.productsRepo.findOne({ where: { id } });
    if (!p) throw new NotFoundException("product not found");
    return p;
  }

  async adjustQuantity(payload: {
    productId: string;
    change: number;
    userId?: string;
    reason?: string;
    allowNegative?: boolean;
  }) {
    const { productId, change, userId, reason, allowNegative } = payload;
    if (!change || change === 0)
      throw new BadRequestException("change must be a non-zero integer");

    return await AppDataSource.transaction(async (manager) => {
      const product = await manager.findOne(Product, {
        where: { id: productId },
        lock: { mode: "pessimistic_write" },
      });
      if (!product) throw new NotFoundException("product not found");

      const previous = product.quantity;
      const next = previous + change;
      if (next < 0 && !allowNegative) {
        throw new BadRequestException("resulting quantity would be negative");
      }
      product.quantity = next;
      await manager.save(product);

      const tx = manager.create(TransactionHistory, {
        productId,
        userId: userId ?? null,
        change,
        previousQuantity: previous,
        newQuantity: next,
        reason: reason ?? null,
      });
      await manager.save(tx);

      return { product, transaction: tx };
    });
  }
}
