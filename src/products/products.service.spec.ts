import { DataStoreService } from '../database/data-store.service';
import { ProductsService } from './products.service';
describe('ProductsService', () => {
  it('returns pagination metadata and a cursor', () => { const service = new ProductsService(new DataStoreService()); const result = service.list({ limit: 2, skip: 0 }); expect(result.data).toHaveLength(2); expect(result.meta.nextCursor).toBe('2'); });
});
