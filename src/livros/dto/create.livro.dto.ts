import { IsOptional, IsString, IsUUID, IsUrl } from 'class-validator';

export class CreateLivroDto {
  @IsString()
  titulo!: string;

  @IsUUID()
  autorId!: string;

  @IsUUID()
  assuntoId!: string;

  @IsOptional()
  @IsUrl()
  urlImagem?: string;
}
