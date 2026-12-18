import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class GrpcPaymentRequestDto {
  @ApiProperty({ example: 'order-browser-101' })
  @IsString()
  @MinLength(1)
  orderId!: string;

  @ApiProperty({ example: 799 })
  @IsNumber()
  @IsPositive()
  amount!: number;

  @ApiProperty({ example: 'PKR' })
  @IsString()
  @MinLength(1)
  currency!: string;
}

