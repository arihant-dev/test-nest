import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable, tap } from 'rxjs';



@Injectable()
export class TimingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const start = Date.now();
    return next.handle().pipe(
      tap(() => console.log('Execution time: ' + (Date.now() - start) + 'ms')),
      map(data => {
        return {
          ...data,
          executionTime: Date.now() - start + 'ms'
        }
      })
    );
  }
}
