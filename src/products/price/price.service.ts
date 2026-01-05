import { Injectable } from '@nestjs/common';

@Injectable()
export class PriceService {
    applyDiscount(product: any, percent: number) {
        if (!product || typeof product.price !== 'number') {
            throw new Error('Invalid product');
        }
        if (typeof percent !== 'number' || percent < 0 || percent > 100) {
      throw new Error('Invalid discount percent');
    }
    const discountedPrice = product.price - (product.price * percent) / 100;
    return { ...product, discountedPrice };
    }
}
