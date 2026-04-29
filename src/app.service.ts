import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  secondPage(): string {
    return 'This is the second page!';
  }
}
