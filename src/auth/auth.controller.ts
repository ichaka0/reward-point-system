import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpStatus, Request, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from '../guards/localAuthGuard.guard';
import { Response } from 'express';
import { JwtAuthGuard } from 'src/guards/jwtAuth.guard';
import { Public } from './public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

@Public()
 @UseGuards(LocalAuthGuard, JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Request() req, @Res({ passthrough: true }) res: Response) {
    const token = this.authService.login(req.user);
    res.cookie('access_token', token, { httpOnly: true ,
      secure: true,
      sameSite: 'lax',
      maxAge: 3600000,
    });
    return { message: 'Logged in successfully', access_token: token };
  }


@UseGuards(LocalAuthGuard, JwtAuthGuard)
@Post('auth/logout')
async logout(@Request() req) {
  return req.logout();
}


}
