import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthLoginDto } from './dto/auth-login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';

@Injectable()
export class AuthService {
  /**
   * Login a user and return an access token.
   * @returns {Promise<{accessToken: string}>}
   * @param {AuthLoginDto} authLoginDto
   */
  async login(authLoginDto: AuthLoginDto): Promise<AuthResponseDto> {
    const { username, password } = authLoginDto;
    if (username && password) {
      return new Promise((resolve) => {
        resolve({
          token: 'token',
          uid: '123',
          username: username,
          nickname: 'Hello',
        });
      });
    } else {
      throw new UnauthorizedException('Please check your login credentials');
    }
  }

  logout(): void {
    return;
  }
}
