import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/jwt.auth.guard';
import { UsuariosLivrosService } from './usuariosLivros.service';
import { ListUsuariosLivrosQueryDto } from './dto/list.usuarios.livros.dto';
import { CreateUsuarioLivroDto } from './dto/create.usuariosLivros.dto';
import { UpdateUsuarioLivroDto } from './dto/update.usuariosLivros.dto';


@ApiTags('Usuário-Livros')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('usuarios-livros')

export class UsuariosLivrosController {
  constructor(private readonly service: UsuariosLivrosService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar vínculos usuário-livro (filtros opcionais)' })
  @ApiResponse({ status: 200, description: 'Lista de vínculos.' })
  findAll(@Query() query: ListUsuariosLivrosQueryDto) {
    return this.service.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Vincular livro a usuário' })
  @ApiResponse({ status: 201, description: 'Vínculo criado.' })
  @ApiResponse({ status: 400, description: 'Bad Request - já existe vínculo/entrada inválida.' })
  @ApiResponse({ status: 404, description: 'Not Found - usuário ou livro não encontrado.' })
  create(@Body() dto: CreateUsuarioLivroDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar status do vínculo usuário-livro' })
  @ApiResponse({ status: 200, description: 'Vínculo atualizado.' })
  @ApiResponse({ status: 404, description: 'Not Found - vínculo não encontrado.' })
  update(@Param('id') id: string, @Body() dto: UpdateUsuarioLivroDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remover vínculo usuário-livro' })
  @ApiResponse({ status: 200, description: 'Vínculo removido.' })
  @ApiResponse({ status: 404, description: 'Not Found - vínculo não encontrado.' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
