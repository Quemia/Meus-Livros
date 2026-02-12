import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UsuariosLivrosController } from './usuariosLivros.controller';
import { UsuariosLivrosService } from './usuariosLivros.service';

@Module({
  controllers: [UsuariosLivrosController],
  providers: [UsuariosLivrosService, PrismaService],
})
export class UsuariosLivrosModule {}
