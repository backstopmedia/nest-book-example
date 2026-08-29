import { ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class CleanUserInterceptor implements NestInterceptor {
    intercept(
        context: ExecutionContext,
        stream$: Observable<any>
    ): Observable<any> {
        const clean = user => ({ ...user, password: undefined });

        return stream$.pipe(
            map(data => JSON.parse(JSON.stringify(data))),
            map(data => (Array.isArray(data) ? data.map(clean) : clean(data)))
        );
    }
}
