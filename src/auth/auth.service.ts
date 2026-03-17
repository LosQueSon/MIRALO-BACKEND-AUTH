import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { GoogleUser } from './interfaces/google-user.interface';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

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