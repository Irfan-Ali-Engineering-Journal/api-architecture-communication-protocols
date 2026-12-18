import { Body, Controller, Headers, Post } from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { PaymentsService, PaymentRequest } from './payments.service';
@ApiTags('payments') @Controller('v1/payments') export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}
  @Post() @ApiHeader({ name: 'Idempotency-Key', required: false }) process(@Body() body: PaymentRequest, @Headers('idempotency-key') key?: string) { return this.payments.process(body, key); }
}
