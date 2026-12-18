import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class PaymentRequestDto {
  @ApiProperty({ example: 'order-101', description: 'The order being paid for' })
  @IsString()
  @MinLength(1)
  orderId!: string;

  @ApiProperty({ example: 1500, description: 'Payment amount' })
  @IsNumber()
  @IsPositive()
  amount!: number;

  @ApiProperty({ example: 'PKR', description: 'ISO-style currency code' })
  @IsString()
  @MinLength(1)
  currency!: string;
}

