import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { ProductsV2Controller } from './products-v2.controller';
@Module({ controllers: [ProductsController, ProductsV2Controller], providers: [ProductsService], exports: [ProductsService] })
export class ProductsModule {}
