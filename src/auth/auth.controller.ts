import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { GoogleAuthGuard } from './google-auth.guard';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly configService: ConfigService,
    ) { }

    @Get('google')
    @UseGuards(GoogleAuthGuard)
    async googleAuth() {
        // Passport redirige automáticamente a Google
    }

    @Get('google/callback')
    @UseGuards(GoogleAuthGuard)
    async googleAuthCallback(@Req() req: Request, @Res() res: Response) {
        const token = this.authService.generateJwt(req.user as any);
        const frontendUrl = this.configService.get<string>('FRONTEND_URL');

        return res.json({
            message: 'Login exitoso',
            token,
        });
    }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    getProfile(@Req() req: Request) {
        return {
            message: 'Usuario autenticado',
            user: req.user,
        };
    }
}