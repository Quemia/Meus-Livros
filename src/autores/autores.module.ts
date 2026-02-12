import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AutoresService } from './autores.service';
import { AutoresController } from './autores.controller';

@Module({
  controllers: [AutoresController],
  providers: [AutoresService, PrismaService],
})
export class AutoresModule {}
