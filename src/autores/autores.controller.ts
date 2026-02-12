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
import { AutoresService } from './autores.service';
import { CreateAutorDto } from './dto/create.autor.dto';
import { UpdateAutorDto } from './dto/update.autor.dto';
import { JwtAuthGuard } from 'src/auth/jwt.auth.guard';
import { FilterAutorDto } from './dto/filter.autor';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';

@UseGuards(JwtAuthGuard)
@Controller('autores')
export class AutoresController {
  constructor(private readonly autoresService: AutoresService) {}

  /////// =============== ///////
  //////  Listar Autores ///////
  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Listar todos os autores',
    description:
      'Retorna uma lista paginada de autores com suporte a ordenação',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de autores retornada com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Parâmetros inválidos.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  async findAll(@Query() filter: FilterAutorDto) {
    return this.autoresService.findAll(filter);
  }

  /////// ===================== ///////
  //////  Listar Autores por Id ///////
  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Buscar um autor por ID',
    description:
      'Retorna os dados de um autor específico',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do autor',
  })
  @ApiResponse({
    status: 200,
    description: 'Autor encontrado com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - ID inválido.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Autor não encontrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  findOne(@Param('id') id: string) {
    return this.autoresService.findOne(id);
  }

  /////// ============= ///////
  //////  Cria Autores ///////
  @Post()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Criar um novo autor',
    description: 'Cria um novo autor no sistema',
  })
  @ApiResponse({
    status: 201,
    description: 'Autor criado com sucesso.',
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
    description: 'Forbidden - Sem permissão para criar autores.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Autor já existe.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  create(@Body() dto: CreateAutorDto) {
    return this.autoresService.create(dto);
  }

  /////// =============== ///////
  //////  Edita Autores  ///////
  @Put(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Atualizar um autor',
    description: 'Atualiza os dados de um autor existente',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do autor',
  })
  @ApiResponse({
    status: 200,
    description: 'Autor atualizado com sucesso.',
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
    description: 'Forbidden - Sem permissão para editar autores.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Autor não encontrado.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Nome de autor já existe.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  update(@Param('id') id: string, @Body() dto: UpdateAutorDto) {
    return this.autoresService.update(id, dto);
  }

  /////// =============== ///////
  //////  Remove Autores ///////
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Remover um autor',
    description:
      'Remove um autor do sistema (se não possuir livros vinculados)',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do autor',
  })
  @ApiResponse({
    status: 200,
    description: 'Autor removido com sucesso.',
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
    description: 'Forbidden - Sem permissão para remover autores.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Autor não encontrado.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Autor possui livros vinculados.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  remove(@Param('id') id: string) {
    return this.autoresService.remove(id);
  }
}
