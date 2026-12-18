import { Body, Controller, Headers, Post } from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { PaymentRequestDto } from './dto/payment-request.dto';
@ApiTags('payments') @Controller('v1/payments') export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}
  @Post() @ApiHeader({ name: 'Idempotency-Key', required: false }) process(@Body() body: PaymentRequestDto, @Headers('idempotency-key') key?: string) { return this.payments.process(body, key); }
}
