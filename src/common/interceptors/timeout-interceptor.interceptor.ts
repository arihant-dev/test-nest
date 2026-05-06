import { 
  CallHandler, 
  ExecutionContext, 
  Injectable, 
  NestInterceptor, 
  RequestTimeoutException 
} from '@nestjs/common';
import { 
  catchError, 
  Observable, 
  throwError, 
  TimeoutError, 
  timeout, 
  tap 
} from 'rxjs';

@Injectable()
export class TimeoutInterceptorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Timeout Interceptor Before....');
    return next.handle().pipe(
      tap(() => console.log('Timeout Interceptor After....')),
      timeout(5000),
      catchError(err => {
        if (err instanceof TimeoutError) {
          return throwError(() => new RequestTimeoutException());
        }
        return throwError(() => err as unknown);
      })
    );
  }
}
