import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { LivrosService } from './livro.service';
import { CreateLivroDto } from './dto/create.livro.dto';
import { UpdateLivroDto } from './dto/update.livro.dto';
import { FilterLivroDto } from './dto/filter.livros.dto';
import { JwtAuthGuard } from 'src/auth/jwt.auth.guard';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';

@UseGuards(JwtAuthGuard)
@Controller('livros')
export class LivrosController {
  constructor(private readonly livrosService: LivrosService) {}

  /////// ============== ///////
  //////  Listar Livros ///////
  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Listar todos os livros',
    description: 'Retorna uma lista paginada de livros com suporte a ordenação',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de livros retornada com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Parâmetros inválidos.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  findAll(@Query() filter: FilterLivroDto) {
    return this.livrosService.findAll(filter);
  }

  /////// ===================== ///////
  //////  Listar Livros por Id ///////
  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Buscar um livros por ID',
    description: 'Retorna os dados de um livros específico',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do livros',
  })
  @ApiResponse({
    status: 200,
    description: 'Livros encontrado com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - ID inválido.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Livros não encontrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.livrosService.findOne(id);
  }

  /////// ============ ///////
  //////  Cria Livros ///////
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Criar um novo livros',
    description: 'Cria um novo livros no sistema',
  })
  @ApiResponse({
    status: 201,
    description: 'Livros criado com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Dados inválidos.',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT ausente ou inválido.',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Sem permissão para criar livros.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Livros já existe.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  @Post()
  create(@Body() dto: CreateLivroDto) {
    return this.livrosService.create(dto);
  }

  /////// =============== ///////
  //////  Edita Livros  ///////
  @Put(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Atualizar um livros',
    description: 'Atualiza os dados de um livros existente',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do livros',
  })
  @ApiResponse({
    status: 200,
    description: 'Livros atualizado com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - ID ou dados inválidos.',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT ausente ou inválido.',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Sem permissão para editar livros.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Livros não encontrado.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Nome de livros já existe.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  update(@Param('id') id: string, @Body() dto: UpdateLivroDto) {
    return this.livrosService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Remover um livros',
    description: 'Remove um livros do sistema',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do livros',
  })
  @ApiResponse({
    status: 200,
    description: 'Livros removido com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - ID inválido.',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT ausente ou inválido.',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Sem permissão para remover livros.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Livros não encontrado.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Livros possui livros vinculados.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  remove(@Param('id') id: string) {
    return this.livrosService.remove(id);
  }
}
