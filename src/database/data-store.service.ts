import { Injectable } from '@nestjs/common';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export interface Product { id: number; title: string; description: string; price: number; discountPercentage: number; rating: number; stock: number; brand: string; category: string; thumbnail: string; }
export interface User { id: number; firstName: string; lastName: string; email: string; }
export interface Order { id: string; productId: number; amount: number; status: string; createdAt: string; }

const fallback: Product[] = [
  { id: 1, title: 'Connectly Phone', description: 'Demo smartphone', price: 799, discountPercentage: 10, rating: 4.5, stock: 42, brand: 'Connectly', category: 'smartphones', thumbnail: 'https://dummyjson.com/image/200x200', },
  { id: 2, title: 'Connectly Laptop', description: 'Demo laptop', price: 1299, discountPercentage: 5, rating: 4.3, stock: 18, brand: 'Connectly', category: 'laptops', thumbnail: 'https://dummyjson.com/image/200x200', },
  { id: 3, title: 'Connectly Watch', description: 'Demo smartwatch', price: 199, discountPercentage: 8, rating: 4.1, stock: 65, brand: 'Connectly', category: 'mens-watches', thumbnail: 'https://dummyjson.com/image/200x200', },
  { id: 4, title: 'Connectly Headphones', description: 'Demo headphones', price: 149, discountPercentage: 12, rating: 4.6, stock: 33, brand: 'Connectly', category: 'smartphones', thumbnail: 'https://dummyjson.com/image/200x200', },
  { id: 5, title: 'Connectly Tablet', description: 'Demo tablet', price: 499, discountPercentage: 7, rating: 4.0, stock: 21, brand: 'Connectly', category: 'tablets', thumbnail: 'https://dummyjson.com/image/200x200', },
];

@Injectable()
export class DataStoreService {
  private products: Product[] = this.load<Product[]>('products.json', fallback);
  private users: User[] = this.load<User[]>('users.json', [{ id: 1, firstName: 'Ayesha', lastName: 'Khan', email: 'ayesha@example.com' }, { id: 2, firstName: 'Ali', lastName: 'Raza', email: 'ali@example.com' }]);
  private orders = new Map<string, Order>();
  private lookupCount = 0;
  private load<T>(name: string, fallbackValue: T): T { const path = join(process.cwd(), 'src', 'database', 'seed', name); return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fallbackValue; }
  listProducts() { this.lookupCount++; return [...this.products]; }
  findProduct(id: number) { this.lookupCount++; return this.products.find((p) => p.id === id); }
  findProducts(ids: number[]) { this.lookupCount++; return this.products.filter((p) => ids.includes(p.id)); }
  listUsers() { this.lookupCount++; return [...this.users]; }
  findUser(id: number) { this.lookupCount++; return this.users.find((u) => u.id === id); }
  getLookupCount() { return this.lookupCount; }
  resetLookupCount() { this.lookupCount = 0; }
  saveOrder(order: Order) { this.orders.set(order.id, order); return order; }
  findOrder(id: string) { return this.orders.get(id) ?? { id, productId: 1, amount: 799, status: 'confirmed', createdAt: new Date().toISOString() }; }
}
