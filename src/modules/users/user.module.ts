import { Module } from '@nestjs/common';
import { UserController } from 'src/controllers/users/user.controller';
import { UserService } from 'src/services/users/user.service';

@Module({
  imports: [],
  providers: [UserService],
  controllers: [UserController],
  exports: [],
})
export class UserModule {}
