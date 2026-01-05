import { Controller, Get, Param, Query, NotFoundException, BadRequestException } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @Get()
    getAllProducts() {
        return this.productsService.findAll();
    }

    @Get('id/:id')
    getProductById(@Param('id') id: Number) {
        return this.productsService.findOneById(Number(id));
    }

    @Get('category/:category')
    getProductsByCategory(@Param('category') category: string) {
        return this.productsService.findByCategory(category);
    }

    @Get('discount/:id')
  getDiscountedProduct(
    @Param('id') id: string,
    @Query('percent') percent: string
  ) {
    if (!percent) {
      throw new BadRequestException('Missing percent parameter');
    }
    const percentNum = Number(percent);
    if (isNaN(percentNum) || percentNum < 0 || percentNum > 100) {
      throw new BadRequestException('Invalid percent parameter');
    }
    const idNum = Number(id);
    if (isNaN(idNum)) {
      throw new BadRequestException('Invalid product ID');
    }
    const discounted = this.productsService.findOneWithDiscount(idNum, percentNum);
    if (!discounted) {
      throw new NotFoundException('Invalid product ID');
    }
    return discounted;
  }

}
