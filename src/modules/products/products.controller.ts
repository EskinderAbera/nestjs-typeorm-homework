import { ApiTags } from '@nestjs/swagger';
import { Controller, Post, Body, HttpCode, HttpStatus, Put, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { AdjustProductDto } from './dto/adjust-product.dto';

@ApiTags('Products')
@Controller()
export class ProductsController {
  constructor(private svc: ProductsService) {}

  @Post('products')
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateProductDto) {
    return this.svc.create(dto);
  }

  @Put('products/adjust')
  async adjust(@Body() dto: AdjustProductDto) {
    return this.svc.adjustQuantity(dto as any);
  }

  @Get('status/:productId')
  async status(@Param('productId') productId: string) {
    return this.svc.findOne(productId);
  }
}
