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
import { AssuntosService } from './assuntos.service';
import { CreateAssuntoDto } from './dto/create.assuntos.dto';
import { UpdateAssuntoDto } from './dto/update.assuntos.dto';
import { FilterAssuntosDto } from './dto/filter.assuntos.dto';
import { JwtAuthGuard } from 'src/auth/jwt.auth.guard';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';

@UseGuards(JwtAuthGuard)
@Controller('assuntos')
export class AssuntosController {
  constructor(private readonly assuntosService: AssuntosService) {}

  /////// =============== ///////
  //////  Listar Assuntos ///////
  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Listar todos os assuntos',
    description:
      'Retorna uma lista paginada de assuntos com suporte a ordenação',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de assuntos retornada com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Parâmetros inválidos.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  async findAll(@Query() filter: FilterAssuntosDto) {
    return this.assuntosService.findAll(filter);
  }

  /////// ===================== ///////
  //////  Listar Assuntos por Id ///////
  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Buscar um assunto por ID',
    description: 'Retorna os dados de um assunto específico',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do assunto',
  })
  @ApiResponse({
    status: 200,
    description: 'Assunto encontrado com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - ID inválido.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Assunto não encontrado.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  findOne(@Param('id') id: string) {
    return this.assuntosService.findOne(id);
  }

  /////// ============= ///////
  //////  Cria Assunto ///////
  @Post()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Criar um novo assunto',
    description: 'Cria um novo assunto no sistema',
  })
  @ApiResponse({
    status: 201,
    description: 'Assunto criado com sucesso.',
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
    description: 'Forbidden - Sem permissão para criar assunto.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Assunto já existe.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  @Post()
  create(@Body() dto: CreateAssuntoDto) {
    return this.assuntosService.create(dto);
  }

  /////// =============== ///////
  //////  Edita Assunto  ///////
  @Put(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Atualizar um assunto',
    description: 'Atualiza os dados de um assunto existente',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do assunto',
  })
  @ApiResponse({
    status: 200,
    description: 'Assunto atualizado com sucesso.',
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
    description: 'Forbidden - Sem permissão para editar assunto.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Assunto não encontrado.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Nome de assunto já existe.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  update(@Param('id') id: string, @Body() dto: UpdateAssuntoDto) {
    return this.assuntosService.update(id, dto);
  }

  /////// ============== ///////
  //////  Remove Assunto ///////
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Remover um assunto',
    description: 'Remove um assunto do sistema',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do assunto',
  })
  @ApiResponse({
    status: 200,
    description: 'Assunto removido com sucesso.',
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
    description: 'Forbidden - Sem permissão para remover assunto.',
  })
  @ApiResponse({
    status: 404,
    description: 'Not Found - Assunto não encontrado.',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Assunto possui livros vinculados.',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error - Ocorreu um erro inesperado.',
  })
  remove(@Param('id') id: string) {
    return this.assuntosService.remove(id);
  }
}
