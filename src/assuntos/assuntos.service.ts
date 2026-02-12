import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAssuntoDto } from './dto/create.assuntos.dto';
import { UpdateAssuntoDto } from './dto/update.assuntos.dto';
import { FilterAssuntosDto } from './dto/filter.assuntos.dto';
import {
  PaginatedResultDto,
  PaginationMetaDto,
} from 'src/common/dto/pagination.dto';

@Injectable()
export class AssuntosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter: FilterAssuntosDto): Promise<PaginatedResultDto<any>> {
    const { page = 1, limit = 5, skip, take } = filter;
    const sortDirection = filter.getSortDirection();
    const sortField = filter.getSortField();

    const where: any = {};

    if (filter.id) {
      where.id = filter.id;
    }

    if (filter.descricao) {
      where.descricao = {
        contains: filter.descricao.trim(),
        mode: 'insensitive',
      };
    }

    const allowedSortFields = ['id', 'descricao'];
    const safeSortField = allowedSortFields.includes(sortField)
      ? sortField
      : 'id';

    const orderBy: any = {
      [safeSortField]: sortDirection,
    };

    const [assuntos, total] = await Promise.all([
      this.prisma.assunto.findMany({
        where,
        skip,
        take,
        orderBy,
        select: {
          id: true,
          descricao: true,
          created: true,
          updated: true,
          livros: {
            select: {
              id: true,
              titulo: true,
            },
          },
        },
      }),
      this.prisma.assunto.count({ where }),
    ]);

    const totalCount = new PaginationMetaDto(page, limit, total);

    return new PaginatedResultDto(assuntos, totalCount);
  }

  async findOne(id: string) {
    const assunto = await this.prisma.assunto.findUnique({ where: { id } });
    if (!assunto) throw new NotFoundException('Assunto não encontrado');
    return assunto;
  }

  async create(dto: CreateAssuntoDto) {
    const exists = await this.prisma.assunto.findFirst({
      where: { descricao: dto.descricao },
    });
    if (exists)
      throw new BadRequestException('Já existe um assunto com essa descrição');

    return this.prisma.assunto.create({
      data: { descricao: dto.descricao },
    });
  }

  async update(id: string, dto: UpdateAssuntoDto) {
    const exists = await this.prisma.assunto.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Assunto não encontrado');

    if (dto.descricao) {
      const descExists = await this.prisma.assunto.findFirst({
        where: { descricao: dto.descricao, NOT: { id } },
      });
      if (descExists)
        throw new BadRequestException(
          'Já existe um assunto com essa descrição',
        );
    }

    return this.prisma.assunto.update({
      where: { id },
      data: { descricao: dto.descricao },
    });
  }

  async remove(id: string) {
    const exists = await this.prisma.assunto.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Assunto não encontrado');

    try {
      await this.prisma.assunto.delete({ where: { id } });
      return { message: 'Assunto removido com sucesso', id };
    } catch (e: any) {
      throw new BadRequestException(
        'Não é possível remover: existem livros vinculados a este assunto',
      );
    }
  }
}
