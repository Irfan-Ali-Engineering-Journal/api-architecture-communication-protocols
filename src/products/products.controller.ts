import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { ProductsQueryDto } from './dto/products-query.dto';

@ApiTags('products')
@Controller('v1/products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}
  @Get() @ApiOperation({ summary: 'List products with offset or cursor pagination' }) list(@Query() query: ProductsQueryDto) { return this.service.list(query); }
  @Get('search') search(@Query('q') q = '') { return this.service.search(q); }
  @Get('categories') categories() { return this.service.categories(); }
  @Get(':id') get(@Param('id', ParseIntPipe) id: number) { return this.service.get(id); }
}
