import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { PriceService } from './price/price.service';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, PriceService]
})
export class ProductsModule {}
