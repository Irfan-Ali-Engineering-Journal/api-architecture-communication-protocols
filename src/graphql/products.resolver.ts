import { Args, Field, Float, ID, Int, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { ProductsService } from '../products/products.service';
import { DataStoreService, Product } from '../database/data-store.service';
import DataLoader from 'dataloader';

@ObjectType() export class ProductType { @Field(() => ID) id!: number; @Field() title!: string; @Field() description!: string; @Field(() => Float) price!: number; @Field(() => Float) discountPercentage!: number; @Field(() => Float) rating!: number; @Field(() => Int) stock!: number; @Field() brand!: string; @Field() category!: string; @Field() thumbnail!: string; }
@ObjectType() export class ProductPage { @Field(() => [ProductType]) data!: Product[]; @Field(() => Int) total!: number; @Field(() => Int) lookupCount!: number; }
@ObjectType() export class NPlusOneDemo { @Field(() => Int) naiveLookups!: number; @Field(() => Int) batchedLookups!: number; @Field() explanation!: string; }

@Resolver(() => ProductType)
export class ProductResolver {
  constructor(private readonly products: ProductsService, private readonly store: DataStoreService) {}
  @Query(() => ProductPage) productsList(@Args('limit', { type: () => Int, nullable: true, defaultValue: 10 }) limit: number) { this.products.resetLookupCount(); const page = this.products.list({ limit, skip: 0 }); return { data: page.data, total: page.meta.total, lookupCount: this.products.getLookupCount() }; }
  @Query(() => ProductType, { nullable: true }) product(@Args('id', { type: () => Int }) id: number) { return this.products.getRaw(id); }
  @Query(() => [ProductType]) searchProducts(@Args('q') q: string) { return this.products.search(q).data; }
  @Query(() => Int) dataStoreLookups() { return this.store.getLookupCount(); }
  @Query(() => NPlusOneDemo)
  nPlusOneDemo(@Args('count', { type: () => Int, nullable: true, defaultValue: 5 }) count: number) {
    const sample = this.store.listProducts().slice(0, count);
    this.store.resetLookupCount();
    sample.forEach((product) => this.store.findUser((product.id % 2) + 1));
    const naiveLookups = this.store.getLookupCount();
    this.store.resetLookupCount();
    const loader = new DataLoader<number, unknown>(async (ids) => {
      const users = this.store.listUsers();
      return ids.map((id) => users.find((user) => user.id === id));
    });
    return Promise.all(sample.map((product) => loader.load((product.id % 2) + 1))).then(() => ({ naiveLookups, batchedLookups: this.store.getLookupCount(), explanation: 'Counts are real in-memory repository lookups; the batched path uses one DataLoader batch.' }));
  }
}
