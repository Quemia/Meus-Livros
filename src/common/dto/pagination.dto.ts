import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class PaginationDto {
  @ApiPropertyOptional({
    minimum: 1,
    default: 1,
    description: 'Número da página',
  })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    minimum: 1,
    maximum: 100,
    default: 10,
    description: 'Quantidade de itens por página',
  })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 5;

  @ApiPropertyOptional({
    description: 'Campo para ordenação',
  })
  @IsOptional()
  @IsString()
  sortBy?: string = 'created';

  @ApiPropertyOptional({
    enum: SortOrder,
    default: SortOrder.DESC,
    description: 'Ordem de classificação',
  })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder = SortOrder.DESC;

  @ApiPropertyOptional({
    description: 'Alias para sortBy - campo para ordenação',
    example: 'created',
  })
  @IsOptional()
  @IsString({ message: 'orderBy deve ser uma string' })
  orderBy?: string;

  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1, { message: 'pageSize deve ser no mínimo 1' })
  @Max(100, { message: 'pageSize deve ser no máximo 100' })
  pageSize?: number;

  @IsOptional()
  @IsString({ message: 'sort deve ser uma string' })
  sort?: string;

  get skip(): number {
    return ((this.page ?? 1) - 1) * (this.limit ?? 10);
  }

  get take(): number {
    return this.limit ?? 10;
  }

  getSortField(): string {
    if (this.sort) {
      const isDescending = this.sort.startsWith('-');
      return isDescending ? this.sort.substring(1) : this.sort.split(':')[0];
    }
    return this.orderBy ?? this.sortBy ?? 'created';
  }

  getSortDirection(): 'asc' | 'desc' {
    if (this.sort) {
      if (this.sort.startsWith('-')) {
        return 'desc';
      }
      if (this.sort.includes(':')) {
        const direction = this.sort.split(':')[1]?.toUpperCase();
        return direction === 'ASC' ? 'asc' : 'desc';
      }
    }
    return this.sortOrder?.toLowerCase() === 'asc' ? 'asc' : 'desc';
  }
}

export class PaginationMetaDto {
  @ApiPropertyOptional({ description: 'Página atual', example: 1 })
  page: number;

  @ApiPropertyOptional({ description: 'Itens por página', example: 10 })
  limit: number;

  @ApiPropertyOptional({ description: 'Total de itens', example: 100 })
  totalItems: number;

  @ApiPropertyOptional({ description: 'Total de páginas', example: 10 })
  totalPages: number;

  @ApiPropertyOptional({ description: 'Tem página anterior?', example: false })
  hasPreviousPage: boolean;

  @ApiPropertyOptional({ description: 'Tem próxima página?', example: true })
  hasNextPage: boolean;

  constructor(page: number, limit: number, totalItems: number) {
    this.page = page;
    this.limit = limit;
    this.totalItems = totalItems;
    this.totalPages = Math.ceil(totalItems / limit);
    this.hasPreviousPage = this.hasPreviousPage;
    this.hasNextPage = page < this.totalPages;
  }
}

export class PaginatedResultDto<T> {
  data: T[];
  meta: PaginationMetaDto;

  constructor(data: T[], meta: PaginationMetaDto) {
    this.data = data;
    this.meta = meta;
  }
}
