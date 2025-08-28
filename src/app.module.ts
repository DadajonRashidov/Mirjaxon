import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AlwaysMiddleware } from './middlewares/always.middleware';
import { DevMiddleware } from './middlewares/dev.middleware';
import { ProdMiddleware } from './middlewares/prod.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  constructor(private readonly configService: ConfigService) {}

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AlwaysMiddleware).forRoutes('*');

    const isDev =
      this.configService.get<boolean>('IS_DEV') === true ||
      this.configService.get<string>('IS_DEV') === 'true';
    console.log('IS_DEV:', isDev);

    if (isDev) {
      consumer.apply(DevMiddleware).forRoutes('*');
    } else {
      consumer.apply(ProdMiddleware).forRoutes('*');
    }
  }
}
