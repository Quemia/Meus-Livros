import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationDto } from 'src/common/dto/pagination.dto';

export class FilterAssuntosDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filtra por ID do assunto.',
  })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiPropertyOptional({
    description: 'Filtra assuntos por descrição.',
  })
  @IsOptional()
  @IsString()
  descricao?: string;

  @ApiPropertyOptional({
    description: 'Campo para ordenação',
    enum: ['id', 'descricao'],
    default: 'id',
  })
  @IsOptional()
  sortBy?: 'id' | 'descricao';
}
