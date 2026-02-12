import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLivroDto } from './dto/create.livro.dto';
import { UpdateLivroDto } from './dto/update.livro.dto';
import { FilterLivroDto } from './dto/filter.livros.dto';
import {
  PaginatedResultDto,
  PaginationMetaDto,
} from 'src/common/dto/pagination.dto';

@Injectable()
export class LivrosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter: FilterLivroDto): Promise<PaginatedResultDto<any>> {
    const { page = 1, limit = 5, skip, take } = filter;
    const sortDirection = filter.getSortDirection();
    const sortField = filter.getSortField();

    const where: any = {};

    // filtros
    if (filter.titulo) {
      where.titulo = { contains: filter.titulo.trim(), mode: 'insensitive' };
    }

    if (filter.autor) {
      where.autorId = filter.autor;
    }

    if (filter.assunto) {
      where.assuntoId = filter.assunto;
    }

    if (
      filter.usuario ||
      filter.status ||
      filter.dataInicial ||
      filter.dataFinal
    ) {
      const some: any = {};

      if (filter.usuario) {
        some.usuarioId = filter.usuario;
      }
      if (filter.status) {
        some.status = filter.status;
      }

      if (filter.dataInicial || filter.dataFinal) {
        const dataStatus: any = {};

        if (filter.dataInicial) {
          dataStatus.gte = new Date(`${filter.dataInicial}T00:00:00.000Z`);
        }
        if (filter.dataFinal) {
          dataStatus.lte = new Date(`${filter.dataFinal}T23:59:59.999Z`);
        }

        some.dataStatus = dataStatus;
      }

      where.usuarios = { some };
    }

    let orderBy: any = { id: sortDirection };

    if (sortField === 'autor') {
      orderBy = { autor: { nome: sortDirection } };
    } else if (sortField === 'assunto') {
      orderBy = { assunto: { descricao: sortDirection } };
    } else {
      const allowedSortFields = ['id', 'titulo', 'created', 'updated'];
      const safeSortField = allowedSortFields.includes(sortField)
        ? sortField
        : 'id';
      orderBy = { [safeSortField]: sortDirection };
    }

    const [livros, total] = await Promise.all([
      this.prisma.livro.findMany({
        where,
        skip,
        take,
        orderBy,
        select: {
          id: true,
          titulo: true,
          autorId: true,
          assuntoId: true,
          urlImagem: true,
          created: true,
          updated: true,
          autor: {
            select: {
              id: true,
              nome: true,
            },
          },
          assunto: {
            select: {
              id: true,
              descricao: true,
            },
          },
        },
      }),
      this.prisma.livro.count({ where }),
    ]);

    const totalCount = new PaginationMetaDto(page, limit, total);

    return new PaginatedResultDto(livros, totalCount);
  }

  async findOne(id: string) {
    const livro = await this.prisma.livro.findUnique({
      where: { id },
      include: { autor: true, assunto: true },
    });

    if (!livro) throw new NotFoundException('Livro não encontrado');
    return livro;
  }

  async create(dto: CreateLivroDto) {
    const [autor, assunto] = await Promise.all([
      this.prisma.autor.findUnique({ where: { id: dto.autorId } }),
      this.prisma.assunto.findUnique({ where: { id: dto.assuntoId } }),
    ]);

    if (!autor)
      throw new BadRequestException('Autor inválido (autorId não encontrado)');
    if (!assunto)
      throw new BadRequestException(
        'Assunto inválido (assuntoId não encontrado)',
      );

    return this.prisma.livro.create({
      data: {
        titulo: dto.titulo,
        autorId: dto.autorId,
        assuntoId: dto.assuntoId,
        urlImagem: dto.urlImagem,
      },
      include: { autor: true, assunto: true },
    });
  }

  async update(id: string, dto: UpdateLivroDto) {
    const exists = await this.prisma.livro.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Livro não encontrado');

    // se trocar FK, valida
    if (dto.autorId) {
      const autor = await this.prisma.autor.findUnique({
        where: { id: dto.autorId },
      });
      if (!autor)
        throw new BadRequestException(
          'Autor inválido (autorId não encontrado)',
        );
    }
    if (dto.assuntoId) {
      const assunto = await this.prisma.assunto.findUnique({
        where: { id: dto.assuntoId },
      });
      if (!assunto)
        throw new BadRequestException(
          'Assunto inválido (assuntoId não encontrado)',
        );
    }

    return this.prisma.livro.update({
      where: { id },
      data: {
        titulo: dto.titulo,
        autorId: dto.autorId,
        assuntoId: dto.assuntoId,
        urlImagem: dto.urlImagem,
      },
      include: { autor: true, assunto: true },
    });
  }

  async remove(id: string) {
    const exists = await this.prisma.livro.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Livro não encontrado');

    await this.prisma.livro.delete({ where: { id } });
    return { message: 'Livro removido com sucesso', id };
  }
}
