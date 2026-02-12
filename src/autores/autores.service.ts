import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAutorDto } from './dto/create.autor.dto';
import { UpdateAutorDto } from './dto/update.autor.dto';
import { FilterAutorDto } from './dto/filter.autor';
import {
  PaginatedResultDto,
  PaginationMetaDto,
} from 'src/common/dto/pagination.dto';

@Injectable()
export class AutoresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter: FilterAutorDto): Promise<PaginatedResultDto<any>> {
    const { page = 1, limit = 5, skip, take } = filter;
    const sortDirection = filter.getSortDirection();
    const sortField = filter.getSortField();

    const where: any = {};

    if (filter.id) {
      where.id = filter.id;
    }

    if (filter.nome) {
      where.nome = {
        contains: filter.nome.trim(),
        mode: 'insensitive',
      };
    }
    const allowedSortFields = ['id', 'nome'];
    const safeSortField = allowedSortFields.includes(sortField)
      ? sortField
      : 'id';

    const orderBy: any = {
      [safeSortField]: sortDirection,
    };

    const [autores, total] = await Promise.all([
      this.prisma.autor.findMany({
        where,
        skip,
        take,
        orderBy,
        select: {
          id: true,
          nome: true,
          created: true,
          updated: true,
          livros: {
            select: {
              id: true,
              titulo: true,
              urlImagem: true,
              assunto: {
                select: {
                  id: true,
                  descricao: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.autor.count({ where }),
    ]);

    const totalCount = new PaginationMetaDto(page, limit, total);

    return new PaginatedResultDto(autores, totalCount);
  }

  async findOne(id: string) {
    const autor = await this.prisma.autor.findUnique({ where: { id } });
    if (!autor) throw new NotFoundException('Autor não encontrado');
    return autor;
  }

  async create(dto: CreateAutorDto) {
    const exists = await this.prisma.autor.findFirst({
      where: { nome: dto.nome },
    });
    if (exists)
      throw new BadRequestException('Já existe um autor com esse nome');

    return this.prisma.autor.create({
      data: { nome: dto.nome },
    });
  }

  async update(id: string, dto: UpdateAutorDto) {
    const exists = await this.prisma.autor.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Autor não encontrado');

    if (dto.nome) {
      const nameExists = await this.prisma.autor.findFirst({
        where: { nome: dto.nome, NOT: { id } },
      });
      if (nameExists)
        throw new BadRequestException('Já existe um autor com esse nome');
    }

    return this.prisma.autor.update({
      where: { id },
      data: { nome: dto.nome },
    });
  }

  async remove(id: string) {
    const exists = await this.prisma.autor.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Autor não encontrado');

    try {
      await this.prisma.autor.delete({ where: { id } });
      return { message: 'Autor removido com sucesso', id };
    } catch (e: any) {
      throw new BadRequestException(
        'Não é possível remover: existem livros vinculados a este autor',
      );
    }
  }
}
