import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { StatusLivro } from '@prisma/client';

export class ListUsuariosLivrosQueryDto {
  @IsOptional()
  @IsUUID()
  usuarioId?: string;

  @IsOptional()
  @IsUUID()
  livroId?: string;

  @IsOptional()
  @IsEnum(StatusLivro)
  status?: StatusLivro;
}
