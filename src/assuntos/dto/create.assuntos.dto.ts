import { IsString } from 'class-validator';

export class CreateAssuntoDto {
  @IsString()
  descricao!: string;
}
