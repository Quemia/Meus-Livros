import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, senha: string) {
    if (!email || !senha) {
      throw new BadRequestException('Email e senha são obrigatórios');
    }

    const usuario = await this.prisma.usuario.findUnique({
      where: { email },
    });

    if (!usuario) throw new UnauthorizedException('Credenciais inválidas');

    const ok = await bcrypt.compare(senha, usuario.senha);
    if (!ok) throw new UnauthorizedException('Credenciais inválidas');

    const payload = {
      sub: usuario.id,
      email: usuario.email,
      admin: usuario.admin,
    };

    return {
      access_token: await this.jwt.signAsync(payload),
    };
  }
}
