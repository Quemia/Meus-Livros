import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUsersDto } from './dto/create.user.dto';
import * as bcrypt from 'bcryptjs';
import { UpdateUsuarioDto } from './dto/update.user.dto';
import { FilterUserDto } from './dto/filter.user.dto';
import {
  PaginatedResultDto,
  PaginationMetaDto,
} from 'src/common/dto/pagination.dto';
import { contains } from 'class-validator';
import { ListUserLivrosQueryDto } from './dto/list.user.livros.dto';

export type User = {
  id: number;
  name: string;
  email: string;
};

@Injectable()
export class UsuariosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter: FilterUserDto): Promise<PaginatedResultDto<any>> {
    const { page = 1, limit = 5, skip, take } = filter;
    const sortDirection = filter.getSortDirection();
    const sortField = filter.getSortField();

    const where: any = {};

    if (filter.id) {
      where.id = filter.id;
    }

    if (filter.email) {
      where.email = { contains: filter.email.trim(), mode: 'insensitive' };
    }

    if (filter.nome) {
      where.nome = { contains: filter.nome.trim(), mode: 'insensitive' };
    }

    const allowedSortFields = ['id', 'email', 'nome'];
    const safeSortField = allowedSortFields.includes(sortField)
      ? sortField
      : 'email';

    const orderBy: any = {
      [safeSortField]: sortDirection,
    };

    const [usuarios, total] = await Promise.all([
      this.prisma.usuario.findMany({
        where,
        skip,
        take,
        orderBy,
        select: {
          id: true,
          nome: true,
          email: true,
          admin: true,
          created: true,
          updated: true,
        },
      }),
      this.prisma.usuario.count({ where }),
    ]);

    const totalCount = new PaginationMetaDto(page, limit, total);

    return new PaginatedResultDto(usuarios, totalCount);
  }

  async findOne(id: string) {
    const user = await this.prisma.usuario.findFirst({
      where: { id },
      select: {
        id: true,
        nome: true,
        email: true,
        admin: true,
        created: true,
        updated: true,
      },
    });

    return user;
  }

  async findBookByUser(id: string, query: ListUserLivrosQueryDto) {
    const userExists = await this.prisma.usuario.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!userExists) throw new NotFoundException('Usuário não encontrado');

    const where: any = { usuarioId: id };

    //filtro
    if (query.status) {
      where.status = query.status;
    }

    const lista = await this.prisma.usuariosLivros.findMany({
      where,
      orderBy: { dataStatus: 'desc' },
      select: {
        id: true,
        status: true,
        dataStatus: true,
        livro: {
          select: {
            id: true,
            titulo: true,
            urlImagem: true,
            created: true,
            updated: true,
            autor: { select: { id: true, nome: true } },
            assunto: { select: { id: true, descricao: true } },
          },
        },
      },
    });

    return lista.map((it) => ({
      usuarioLivroId: it.id,
      status: it.status,
      dataStatus: it.dataStatus,
      ...it.livro,
    }));
  }

  async create(dto: CreateUsersDto) {
    // verifica se email já existe
    const exists = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
    });

    if (exists) {
      throw new BadRequestException('Email já cadastrado');
    }

    const hashedPassword = await bcrypt.hash(dto.senha, 10);

    const usuario = await this.prisma.usuario.create({
      data: {
        nome: dto.nome,
        email: dto.email,
        senha: hashedPassword,
        admin: dto.admin ?? false,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        admin: true,
        created: true,
      },
    });

    return usuario;
  }

  async update(id: string, dto: UpdateUsuarioDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
    });

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    // se trocar email, verifica duplicidade
    if (dto.email && dto.email !== usuario.email) {
      const emailExists = await this.prisma.usuario.findUnique({
        where: { email: dto.email },
      });

      if (emailExists) {
        throw new BadRequestException('Email já está em uso');
      }
    }

    const data: any = {
      nome: dto.nome,
      email: dto.email,
      admin: dto.admin,
    };

    // só atualiza senha se vier no payload
    if (dto.senha) {
      data.senha = await bcrypt.hash(dto.senha, 10);
    }

    const updated = await this.prisma.usuario.update({
      where: { id },
      data,
      select: {
        id: true,
        nome: true,
        email: true,
        admin: true,
        created: true,
        updated: true,
      },
    });

    return updated;
  }

  async delete(id: string) {
    // garante mensagem 404 bonita (em vez de erro cru do Prisma)
    const exists = await this.prisma.usuario.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Usuário não encontrado');

    await this.prisma.usuario.delete({ where: { id } });

    return { message: 'Usuário removido com sucesso', id };
  }
}
