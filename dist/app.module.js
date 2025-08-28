"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const always_middleware_1 = require("./middlewares/always.middleware");
const dev_middleware_1 = require("./middlewares/dev.middleware");
const prod_middleware_1 = require("./middlewares/prod.middleware");
let AppModule = class AppModule {
    configService;
    constructor(configService) {
        this.configService = configService;
    }
    configure(consumer) {
        consumer.apply(always_middleware_1.AlwaysMiddleware).forRoutes('*');
        const isDev = this.configService.get('IS_DEV') === true ||
            this.configService.get('IS_DEV') === 'true';
        console.log('IS_DEV:', isDev);
        if (isDev) {
            consumer.apply(dev_middleware_1.DevMiddleware).forRoutes('*');
        }
        else {
            consumer.apply(prod_middleware_1.ProdMiddleware).forRoutes('*');
        }
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    }),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AppModule);
//# sourceMappingURL=app.module.js.map