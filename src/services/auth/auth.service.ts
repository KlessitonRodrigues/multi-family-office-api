import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  create(): string {
    return 'Hello World!';
  }
}
