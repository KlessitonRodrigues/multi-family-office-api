import { Body, Controller, Get, Post } from '@nestjs/common';
import type { CreateUserDto } from 'src/schemas/users/user.schema';
import { UserService } from 'src/services/users/user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getUser() {
    return 'get user';
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    return this.userService.create(body);
  }
}
