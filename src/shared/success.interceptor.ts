import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { CommonResponseDto } from './dto/common-response.dto';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable()
export class SuccessInterceptor<T>
  implements NestInterceptor<T, CommonResponseDto<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<CommonResponseDto<T>> {
    // const req = context.switchToHttp().getRequest();
    // if (req.originalUrl === '/api/env' || req.url === '/api/env') {
    //   return next.handle();
    // }
    return next.handle().pipe(
      map((data: T) => ({
        code: 200,
        message: 'OK',
        data,
      })),
    );
  }
}
