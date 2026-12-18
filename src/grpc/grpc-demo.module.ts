import { Module } from '@nestjs/common';
import { GrpcDemoController } from './grpc-demo.controller';
@Module({ controllers: [GrpcDemoController] })
export class GrpcDemoModule {}
