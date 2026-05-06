import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { WrapResponseInterceptor } from './common/interceptors/wrap-response.interceptor';
import { TimeoutInterceptorInterceptor } from './common/interceptors/timeout-interceptor.interceptor';
import { TimingInterceptor } from './common/interceptors/timing.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const options = new DocumentBuilder()
    .setTitle('Students API')
    .setDescription('The students API description')
    .setVersion('1.0')
    .addTag('students')
    .build();

  const document = SwaggerModule.createDocument(app, options);
  // SwaggerModule.setup('api', app, document)

  app.use('/api', apiReference(
    {
      content: document,
    }
  ));

  app.useGlobalFilters(new HttpExceptionFilter());
  // app.useGlobalGuards(new ApiKeyGuard());
  app.useGlobalInterceptors(new WrapResponseInterceptor(), new TimeoutInterceptorInterceptor(), new TimingInterceptor());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true, transformOptions: {
        enableImplicitConversion: true,
      }, }));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
