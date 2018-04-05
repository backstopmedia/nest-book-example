import { Module, NestModule, RequestMethod } from '@nestjs/common';
import { JwtStrategy } from './passport/index';
import { AuthenticationService } from './authentication.service';
import { UserModule } from '../user/user.module';
import { AuthenticationController } from './authentication.controller';

@Module({
    imports: [UserModule],
    controllers: [AuthenticationController],
    components: [AuthenticationService, JwtStrategy],
    exports: [JwtStrategy]
})
export class AuthenticationModule {}
