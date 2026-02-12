import { IsOptional, IsString, IsUUID, IsUrl } from 'class-validator';

export class UpdateLivroDto {
  @IsOptional()
  @IsString()
  titulo?: string;

  @IsOptional()
  @IsUUID()
  autorId?: string;

  @IsOptional()
  @IsUUID()
  assuntoId?: string;

  @IsOptional()
  @IsUrl()
  urlImagem?: string | null; 
}