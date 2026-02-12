import { Module } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';
import { LivrosController } from './livro.controller';
import { LivrosService } from './livro.service';

@Module({
  controllers: [LivrosController],
  providers: [LivrosService, PrismaService],
})
export class LivrosModule {}
