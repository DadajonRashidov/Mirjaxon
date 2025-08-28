// types/middlewares.d.ts
declare module 'xss-clean' {
  import { RequestHandler } from 'express';
  function xssClean(): RequestHandler;
  export = xssClean;
}

declare module 'hpp' {
  import { RequestHandler } from 'express';
  function hpp(): RequestHandler;
  export = hpp;
}

declare module 'csurf' {
  import { RequestHandler } from 'express';
  function csrf(): RequestHandler;
  export = csrf;
}
