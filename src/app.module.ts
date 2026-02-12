import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { LivrosModule } from './livros/livro.module';
import { AutoresModule } from './autores/autores.module';
import { AssuntosModule } from './assuntos/assuntos.module';
import { AuthModule } from './auth/auth.module';
import { UsuariosLivrosModule } from './usuariosLivros/usuariosLivros.module';

@Module({
  imports: [
    AuthModule,
    UsuariosLivrosModule,
    UsuariosModule,
    LivrosModule,
    AutoresModule,
    AssuntosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
