import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { User, UsuariosService } from './usuarios.service';
import { CreateUsersDto } from './dto/create.user.dto';
import { UpdateUsuarioDto } from './dto/update.user.dto';
import { JwtAuthGuard } from 'src/auth/jwt.auth.guard';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { FilterUserDto } from './dto/filter.user.dto';
import { StatusLivro } from '@prisma/client';
import { ListUserLivrosQueryDto } from './dto/list.user.livros.dto';

@Controller('usuario')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  /////// ================== ///////
  //////  Livros de Usuários ///////
  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Listar usuários com paginação',
  })
  @ApiOperation({ summary: 'Listar usuários com paginação e ordenação' })
  @ApiResponse({ status: 200, description: 'Lista paginada de usuários.' })
  @ApiResponse({ status: 201, description: 'Lista Paginada de Usuários.' })
  @ApiBadRequestResponse({
    description: '400 Bad Request - Parâmetros inválidos.',
  })
  @ApiUnauthorizedResponse({
    description: '401 Unauthorized - Token ausente ou inválido.',
  })
  @ApiForbiddenResponse({
    description: '403 Forbidden - Sem permissão para acessar o recurso.',
  })
  @ApiInternalServerErrorResponse({
    description: '500 Internal Server Error - Erro inesperado.',
  })
  async findAll(@Query() filterDto: FilterUserDto) {
    return this.usuariosService.findAll(filterDto);
  }

  /////// ================== ///////
  //////  Usuário ID ///////
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Buscar um usuário por ID',
    description: 'Retorna os dados de um usuário específico',
  })
  @ApiParam({ name: 'id', description: 'ID do usuário' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Bad Request - ID inválido.' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT ausente/ inválido.',
  })
  @ApiResponse({ status: 403, description: 'Forbidden - sem permissão.' })
  @ApiResponse({
    status: 404,
    description: 'Not Found - usuário não encontrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  async findOne(@Param('id') id: string) {
    return this.usuariosService.findOne(id);
  }

  /////// ================== ///////
  //////  Livros por Usuário ///////
  @UseGuards(JwtAuthGuard)
  @Get(':id/livros')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Listar livros de um usuário (com filtro por status [opcional])',
  })
  @ApiParam({ name: 'id', description: 'ID do usuário' })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: StatusLivro,
    description: 'Filtrar por status do livro para o usuário',
  })
  @ApiResponse({ status: 200, description: 'Lista de livros do usuário.' })
  @ApiResponse({ status: 400, description: 'Bad Request - status inválido.' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT ausente/ inválido.',
  })
  @ApiResponse({ status: 403, description: 'Forbidden - sem permissão.' })
  @ApiResponse({
    status: 404,
    description: 'Not Found - usuário não encontrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  async findBookByUser(
    @Param('id') id: string,
    @Query() filterDto: ListUserLivrosQueryDto,
  ) {
    return this.usuariosService.findBookByUser(id, filterDto);
  }

  /////// ================== ///////
  //////  Criação de Usuário ///////
  @Post()
  @ApiOperation({
    summary: 'Criar um usuário',
  })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso.' })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - dados inválidos ou email já cadastrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  async create(@Body() dto: CreateUsersDto) {
    return this.usuariosService.create(dto);
  }

  /////// ================== ///////
  //////  Edição de Usuário ///////

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Atualizar dados de um usuário',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do usuário',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - dados inválidos ou email já em uso.',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT ausente ou inválido.',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - sem permissão para atualizar este usuário.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - usuário não encontrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  async update(@Param('id') id: string, @Body() dto: UpdateUsuarioDto) {
    return this.usuariosService.update(id, dto);
  }

  /////// ================== ///////
  //////  Remoção de Usuário ///////
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Remover um usuário',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do usuário',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário removido com sucesso.',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT ausente ou inválido.',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - sem permissão para remover este usuário.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - usuário não encontrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  async remove(@Param('id') id: string) {
    return this.usuariosService.delete(id);
  }
}
