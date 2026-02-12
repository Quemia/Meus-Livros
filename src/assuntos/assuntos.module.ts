import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AssuntosService } from './assuntos.service';
import { AssuntosController } from './assuntos.controller';

@Module({
  controllers: [AssuntosController],
  providers: [AssuntosService, PrismaService],
})
export class AssuntosModule {}
