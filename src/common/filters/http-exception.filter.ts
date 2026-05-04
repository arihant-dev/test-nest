import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { Response } from 'express';

/**
 *  the catch decorator on top binds the required metadata to the exception
 * this catch decorator can take a single parameter or an array of parameters. The parameter can be either a built-in exception class or a custom exception class. If no parameter is passed, the filter will catch all exceptions.
 */
@Catch(HttpException)
export class HttpExceptionFilter<T extends HttpException> implements ExceptionFilter {
  catch(exception: T, host: ArgumentsHost) {
    const ctx = host.switchToHttp();

    const response = ctx.getResponse<Response>();

    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    const error = typeof response === 'string' 
    ? {message: exceptionResponse} 
    : (exceptionResponse as object);

    response.status(status).json({
      ...error,
      timestamp: new Date().toISOString(),
    });

  }
}
