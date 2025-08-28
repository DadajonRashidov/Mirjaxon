import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
export declare class ProdMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction): void;
}
