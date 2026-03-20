import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { GoogleUser } from './interfaces/google-user.interface';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async loginWithGoogle(user: GoogleUser) {
    const dbUser = await this.prisma.user.upsert({
      where: {
        email: user.email,
      },
      update: {
        name: user.name,
        picture: user.picture,
        googleId: user.googleId,
      },
      create: {
        email: user.email,
        name: user.name,
        picture: user.picture,
        googleId: user.googleId,
      },
    });

    const payload = {
      sub: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      picture: dbUser.picture,
      provider: 'google',
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: dbUser,
    };
  }

  generateJwt(user: GoogleUser): string {
    const payload = {
      sub: user.googleId,
      email: user.email,
      name: user.name,
      picture: user.picture,
      provider: 'google',
    };

    return this.jwtService.sign(payload);
  }
}