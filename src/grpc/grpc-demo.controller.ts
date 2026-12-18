import { Body, Controller, Post, ServiceUnavailableException } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { processPaymentViaGrpc } from './grpc-client';
import { GrpcPaymentRequestDto } from './dto/grpc-payment-request.dto';

@ApiTags('grpc-demo')
@Controller('v1/grpc')
export class GrpcDemoController {
  @Post('payments')
  @ApiOperation({ summary: 'Browser-friendly bridge to the local gRPC PaymentService' })
  async payment(@Body() body: GrpcPaymentRequestDto) {
    try { return await processPaymentViaGrpc(body); }
    catch { throw new ServiceUnavailableException('gRPC PaymentService is not running. Start it with npm run start:grpc.'); }
  }
}
