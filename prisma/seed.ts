import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('\n========================================');
  console.log('🚀 INICIANDO SEED DO BANCO DE DADOS');
  console.log('========================================\n');
 
  //Usuários
  const senhaHash = await bcrypt.hash('123456', 10);

  const usuarios = await prisma.usuario.createMany({
    data: [
      {
        nome: 'Admin Sistema',
        email: 'admin@livraria.com',
        senha: senhaHash,
        admin: true,
      },
      {
        nome: 'João Silva',
        email: 'joao@livraria.com',
        senha: senhaHash,
        admin: false,
      },
      {
        nome: 'Maria Souza',
        email: 'maria@livraria.com',
        senha: senhaHash,
        admin: false,
      },
    ],
  });

  console.log('>>>> Usuários criados');

  //Autores
  const autores = await prisma.autor.createMany({
    data: [
      { nome: 'Machado de Assis' },
      { nome: 'Clarice Lispector' },
      { nome: 'George Orwell' },
      { nome: 'J. K. Rowling' },
      { nome: 'J. R. R. Tolkien' },
    ],
  });

  console.log('>>>> Autores criados');

  // Assuntos (5)
  const assuntos = await prisma.assunto.createMany({
    data: [
      { descricao: 'Literatura Brasileira' },
      { descricao: 'Romance' },
      { descricao: 'Ficção Científica' },
      { descricao: 'Fantasia' },
      { descricao: 'Distopia' },
    ],
  });

  console.log('>>>> Assuntos criados');

  // Buscar IDs para relacionamentos
  const autoresDb = await prisma.autor.findMany();
  const assuntosDb = await prisma.assunto.findMany();

  //  Livros (10)
  const livrosData = [
    { titulo: 'Dom Casmurro', autor: 0, assunto: 0 },
    { titulo: 'Memórias Póstumas', autor: 0, assunto: 0 },
    { titulo: 'A Hora da Estrela', autor: 1, assunto: 1 },
    { titulo: '1984', autor: 2, assunto: 4 },
    { titulo: 'A Revolução dos Bichos', autor: 2, assunto: 4 },
    { titulo: 'Harry Potter e a Pedra Filosofal', autor: 3, assunto: 3 },
    { titulo: 'Harry Potter e a Câmara Secreta', autor: 3, assunto: 3 },
    { titulo: 'O Hobbit', autor: 4, assunto: 3 },
    { titulo: 'O Senhor dos Anéis', autor: 4, assunto: 3 },
    { titulo: 'Ficções do Amanhã', autor: 2, assunto: 2 },
  ];

  for (const livro of livrosData) {
    await prisma.livro.create({
      data: {
        titulo: livro.titulo,
        autorId: autoresDb[livro.autor].id,
        assuntoId: assuntosDb[livro.assunto].id,
        urlImagem: 'https://via.placeholder.com/150',
      },
    });
  }

  console.log('>>>> Livros criados');

  console.log(' Seed finalizado com sucesso!');
}

main()
  .catch((e) => {
    console.error('>>> Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
