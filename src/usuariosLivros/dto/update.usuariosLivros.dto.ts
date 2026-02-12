import { IsEnum, IsOptional } from 'class-validator';
import { StatusLivro } from '@prisma/client';

export class UpdateUsuarioLivroDto {
  @IsOptional()
  @IsEnum(StatusLivro)
  status?: StatusLivro;
}
