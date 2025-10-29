import { UserInfoResponseDto } from './user-info-response.dto';

export class AuthResponseDto extends UserInfoResponseDto {
  token: string;
}
