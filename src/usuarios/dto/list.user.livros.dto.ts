import { IsEnum, IsOptional } from 'class-validator';
import { StatusLivro } from '@prisma/client';

export class ListUserLivrosQueryDto {
  @IsOptional()
  @IsEnum(StatusLivro, {
    message: `status inválido. Valores aceitos: ${Object.values(StatusLivro).join(', ')}`,
  })
  status?: StatusLivro;
}
