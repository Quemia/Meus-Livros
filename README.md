
# Meus Livros
## Começando :rocket:


### Feito Com :bulb:

```shell
  NodeJS
  NestJS 
  Typescrypt
  Postgres
  Prisma
```

### Instalação :wrench:

O primeiro passo é baixar o repositório na sua máquina com git ou em arquivo zip:

```shell
  $ git init

  $ git clone https://github.com/Quemia/Meus-Livros.git
  $ cd Meus-Livros

```

configuração do banco de dados
```shell
  $ npx prisma generate

  $ npx prisma migrate dev --name migrate

  $ npm run seed
```

configurar o `.env` com as variáveis corretas:
```shell
  DATABASE_URL
  JWT_SECRET
```

então você instalará os pacotes necessários e executará o código:

```shell
  $ npm install

  $ npm run start:dev
```

Vizualização do Swagger

```shell
  $ [[localhost:3000/api](http://localhost:3000/api)]
```

### Author :black_nib:
Quemia Oliveira - Code and Documentation [Linkedin](https://www.linkedin.com/in/quemia-caroline-alves-de-oliveira-635042209/)
