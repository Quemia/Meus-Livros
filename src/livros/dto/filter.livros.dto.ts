import { ApiPropertyOptional } from '@nestjs/swagger';
import { StatusLivro } from '@prisma/client';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsISO8601,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { PaginationDto } from 'src/common/dto/pagination.dto';

export class FilterLivroDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filtra livros por um autor específico.',
  })
  @IsOptional()
  @IsUUID()
  autor?: string;

  @ApiPropertyOptional({
    description: 'Filtra livros por um assunto específico.',
  })
  @IsOptional()
  @IsUUID()
  assunto?: string; 

  @ApiPropertyOptional({
    description:
      'Pesquisa livros cujo título contenha total ou parcialmente o termo',
  })
  @IsOptional()
  @IsString()
  titulo?: string;

  @ApiPropertyOptional({
    description:
      'Filtra livros por status de leitura do usuário (A_LER, LENDO, LIDO)',
    enum: StatusLivro,
  })
  @IsOptional()
  @IsEnum(StatusLivro)
  status?: StatusLivro;

  @ApiPropertyOptional({
    description: 'Filtra livros vinculados a um usuário.',
  })
  @IsOptional()
  @IsUUID()
  usuario?: string;

  @ApiPropertyOptional({
    description: 'Data inicial (YYYY-MM-DD) para filtrar dataStatus',
  })
  @IsOptional()
  @IsISO8601()
  dataInicial?: string;

  @ApiPropertyOptional({
    description: 'Data final (YYYY-MM-DD) para filtrar dataStatus',
  })
  @IsOptional()
  @IsISO8601()
  dataFinal?: string;

  @ApiPropertyOptional({
    description: 'Campo para ordenação',
    enum: ['id', 'titulo', 'created', 'updated', 'autor', 'assunto'],
    default: 'id',
  })
  @IsOptional()
  sortBy?: 'id' | 'titulo' | 'created' | 'updated' | 'autor' | 'assunto';
}
