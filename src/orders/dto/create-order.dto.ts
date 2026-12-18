import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ example: 1, description: 'Product ID to order' })
  @IsInt()
  @IsPositive()
  productId!: number;

  @ApiProperty({ example: 799, description: 'Amount to charge' })
  @IsNumber()
  @IsPositive()
  amount!: number;

  @ApiProperty({ example: 'PKR', description: 'ISO-style currency code' })
  @IsString()
  @MinLength(1)
  currency!: string;
}

