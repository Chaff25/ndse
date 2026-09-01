import { Request, Response, NextFunction } from 'express';
export declare class AuthController {
    signup(req: Request, res: Response, next: NextFunction): Promise<void>;
    signin(req: Request, res: Response, next: NextFunction): Promise<void>;
    logout(req: Request, res: Response, next: NextFunction): Promise<void>;
    getMe(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=auth.controller.d.ts.map