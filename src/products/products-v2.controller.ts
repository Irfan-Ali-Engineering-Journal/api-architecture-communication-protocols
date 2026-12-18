import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service';

@ApiTags('products-v2')
@Controller('v2/products')
export class ProductsV2Controller {
  constructor(private readonly products: ProductsService) {}
  @Get(':id')
  get(@Param('id', ParseIntPipe) id: number) {
    const product = this.products.getRaw(id);
    if (!product) return { error: 'Product not found' };
    return { data: { id: product.id, title: product.title, price: product.price, discountPercentage: product.discountPercentage, availabilityStatus: product.stock > 0 ? 'In Stock' : 'Out of Stock' } };
  }
}
