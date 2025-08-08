import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  create(body: any): string {
    console.log(body);
    return 'Hello World!';
  }
}
