import {Module} from '@nestjs/common';
import {CommentGateway} from './comment.gateway';
import {UserModule} from '../../user/user.module';
import {CommentModule} from '../../comment/comment.module';

@Module({
    imports: [UserModule, CommentModule],
    components: [CommentGateway]
})
export class CommentGatewayModule { }