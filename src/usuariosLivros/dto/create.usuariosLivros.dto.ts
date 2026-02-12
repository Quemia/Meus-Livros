import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { StatusLivro } from '@prisma/client';

export class CreateUsuarioLivroDto {
  @IsUUID()
  usuarioId!: string;

  @IsUUID()
  livroId!: string;

  @IsOptional()
  @IsEnum(StatusLivro)
  status?: StatusLivro;
}
