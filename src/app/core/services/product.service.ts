import { Injectable } from '@angular/core';
import { Product } from '../../shared/models/product.model';
import { PRODUCTS } from '../data/products.data';

@Injectable({ providedIn: 'root' })
export class ProductService {
  getAll(): readonly Product[] {
    return PRODUCTS;
  }

  getById(id: number): Product | undefined {
    return PRODUCTS.find((product) => product.id === id);
  }
}
