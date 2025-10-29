import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const res = exception.getResponse();
      let message: string | string[] | undefined;

      if (typeof res === 'string') {
        message = res;
      } else if (res && typeof res === 'object') {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        const anyRes = res as any;
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
        message = anyRes.message ?? anyRes.error ?? exception.message;
      } else {
        message = exception.message;
      }

      const normalizedMessage = Array.isArray(message)
        ? message.join(', ')
        : String(message ?? '');

      response.status(status).json({
        code: status,
        message: normalizedMessage,
      });
      return;
    }

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      code: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
    });
  }
}
