import { IsOptional, IsString } from 'class-validator';

export class UpdateAssuntoDto {
  @IsOptional()
  @IsString()
  descricao?: string;
}
