import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AlwaysMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('✅ AlwaysMiddleware работает всегда');
    next();
  }
}
