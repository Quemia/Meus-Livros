import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationDto } from 'src/common/dto/pagination.dto';

export class FilterUserDto extends PaginationDto {
  @ApiPropertyOptional({ description: 'Filtra por ID do usuário (UUID).' })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiPropertyOptional({
    description: 'Filtra por email (contém, case-insensitive).',
  })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional({
    description: 'Filtra por nome (contém, case-insensitive).',
  })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiPropertyOptional({
    description: 'Ordenação: use "id", "email" ou "nome".',
    default: 'email',
  })
  @IsOptional()
  @IsString()
  sort?: string;
}
