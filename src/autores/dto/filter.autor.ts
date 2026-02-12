import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationDto } from 'src/common/dto/pagination.dto';

export class FilterAutorDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filtra por ID do autor.',
  })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiPropertyOptional({
    description: 'Filtra autor por nome.',
  })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiPropertyOptional({
    description: 'Campo para ordenação',
    enum: ['id', 'nome'],
    default: 'id',
  })
  @IsOptional()
  sortBy?: 'id' | 'nome';
}
