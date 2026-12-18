import { Body, Controller, Get, Param, Post, Headers } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
@ApiTags('orders') @Controller('v1/orders') export class OrdersController {
  constructor(private readonly orders: OrdersService) {}
  @Post() place(@Body() body: { productId: number; amount: number; currency: string }, @Headers('x-correlation-id') correlationId?: string) { return this.orders.place(body, correlationId); }
  @Get(':id') get(@Param('id') id: string) { return this.orders.get(id); }
}
