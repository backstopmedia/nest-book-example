
import { MiddlewaresConsumer } from '@nestjs/common/interfaces/middlewares';
import { Module, NestModule, RequestMethod } from '@nestjs/common';
import { DatabaseModule } from './app/modules/database/database.module';
import { AuthenticationModule } from './app/modules/authentication/authentication.module';
import { UserModule } from './app/modules/user/user.module';
import { EntryModule } from './app/modules/entry/entry.module';
import { CommentModule } from './app/modules/comment/comment.module';
import { UserGatewayModule } from './app/gateways/user/user.gateway.module';
import { CommentGatewayModule } from './app/gateways/comment/comment.gateway.module';
import { AuthenticationMiddleware } from './app/shared/middlewares/authentication.middleware';
import { strategy } from './app/shared';
import { EntryController } from './app/modules/entry/entry.controller';
import { CommentController } from './app/modules/comment/comment.controller';
@Module({
    imports: [
        DatabaseModule,
        AuthenticationModule.forRoot('jwt'),
        UserModule,
        EntryModule,
        CommentModule,
        UserGatewayModule,
        CommentGatewayModule
    ],
    controllers: [],
    components: [],
})
export class AppModule implements NestModule {
    public configure(consumer: MiddlewaresConsumer) {
        const userControllerAuthenticatedRoutes = [
            { path: '/users', method: RequestMethod.GET },
            { path: '/users/:id', method: RequestMethod.GET },
            { path: '/users/:id', method: RequestMethod.PUT },
            { path: '/users/:id', method: RequestMethod.DELETE }
        ];

        consumer
            .apply(AuthenticationMiddleware)
            .with(strategy)
            .forRoutes(
                ...userControllerAuthenticatedRoutes,
                EntryController,
                CommentController
            );
    }
}
