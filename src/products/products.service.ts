import { Injectable, NotFoundException } from '@nestjs/common';
import { DataStoreService, Product } from '../database/data-store.service';
import { ProductsQueryDto } from './dto/products-query.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly store: DataStoreService) {}
  list(query: ProductsQueryDto) {
    let products = this.store.listProducts();
    if (query.category) products = products.filter((p) => p.category === query.category);
    if (query.cursor) { const cursor = Number(query.cursor); if (!Number.isInteger(cursor)) throw new NotFoundException('Invalid cursor'); products = products.filter((p) => p.id > cursor); }
    const items = products.slice(query.skip, query.skip + query.limit);
    const last = items.at(-1);
    return { data: items, meta: { total: products.length, limit: query.limit, skip: query.skip, nextCursor: last && last.id < products.at(-1)!.id ? String(last.id) : null } };
  }
  get(id: number) { const product = this.store.findProduct(id); if (!product) throw new NotFoundException(`Product ${id} not found`); return { data: product }; }
  search(q: string) { const data = this.store.listProducts().filter((p) => `${p.title} ${p.description}`.toLowerCase().includes(q.toLowerCase())); return { data, meta: { total: data.length } }; }
  categories() { return { data: [...new Set(this.store.listProducts().map((p) => p.category))] }; }
  getRaw(id: number): Product | undefined { return this.store.findProduct(id); }
  getLookupCount() { return this.store.getLookupCount(); }
  resetLookupCount() { this.store.resetLookupCount(); }
}
