import { Injectable } from '@nestjs/common';
import { PriceService } from './price/price.service';

export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
}
@Injectable()
export class ProductsService {
    constructor(private readonly priceService: PriceService) {}
    private products: Product[] = [
        { id: 101, name: 'Laptop', category: 'Electronics', price: 1299 },
        { id: 102, name: 'Smartphone', category: 'Electronics', price: 699 },
        { id: 103, name: 'Desk Chair', category: 'Furniture', price: 199 },
    ];

    findAll (): Product[] {
        return this.products;
    }

    findOneById (id: number): Product | undefined {
        return this.products.find((p) => p.id === id);
    }
    
    findByCategory (category: string): Product[] {
        return this.products.filter((p)=> p.category === category);
    }

    findOneWithDiscount(id: number, percent: number) {
    const product = this.findOneById(id);
    if (!product) {
      return null;
    }
    return this.priceService.applyDiscount(product, percent);
  }
}
