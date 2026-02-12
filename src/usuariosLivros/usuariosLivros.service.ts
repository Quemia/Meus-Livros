import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { ListUsuariosLivrosQueryDto } from './dto/list.usuarios.livros.dto';
import { CreateUsuarioLivroDto } from './dto/create.usuariosLivros.dto';
import { UpdateUsuarioLivroDto } from './dto/update.usuariosLivros.dto';

@Injectable()
export class UsuariosLivrosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: ListUsuariosLivrosQueryDto) {
    const where: any = {};
    if (query.usuarioId) where.usuarioId = query.usuarioId;
    if (query.livroId) where.livroId = query.livroId;
    if (query.status) where.status = query.status;

    return this.prisma.usuariosLivros.findMany({
      where,
      orderBy: { dataStatus: 'desc' },
      include: {
        usuario: { select: { id: true, nome: true, email: true, admin: true } },
        livro: {
          include: {
            autor: true,
            assunto: true,
          },
        },
      },
    });
  }

  async create(dto: CreateUsuarioLivroDto) {
    const [usuario, livro] = await Promise.all([
      this.prisma.usuario.findUnique({
        where: { id: dto.usuarioId },
        select: { id: true },
      }),
      this.prisma.livro.findUnique({
        where: { id: dto.livroId },
        select: { id: true },
      }),
    ]);

    if (!usuario) throw new NotFoundException('Usuário não encontrado');
    if (!livro) throw new NotFoundException('Livro não encontrado');

    try {
      return await this.prisma.usuariosLivros.create({
        data: {
          usuarioId: dto.usuarioId,
          livroId: dto.livroId,
          status: dto.status, 
        },
        include: {
          livro: { include: { autor: true, assunto: true } },
        },
      });
    } catch (e: any) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2002'
      ) {
        throw new BadRequestException(
          'Este livro já está vinculado a este usuário',
        );
      }
      throw e;
    }
  }


  async update(id: string, dto: UpdateUsuarioLivroDto) {
    const exists = await this.prisma.usuariosLivros.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!exists)
      throw new NotFoundException('Vínculo usuário-livro não encontrado');

    return this.prisma.usuariosLivros.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.status ? { dataStatus: new Date() } : {}),
      },
      include: {
        livro: { include: { autor: true, assunto: true } },
      },
    });
  }

  async remove(id: string) {
    const exists = await this.prisma.usuariosLivros.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!exists)
      throw new NotFoundException('Vínculo usuário-livro não encontrado');

    await this.prisma.usuariosLivros.delete({ where: { id } });
    return { message: 'Vínculo removido com sucesso', id };
  }
}
