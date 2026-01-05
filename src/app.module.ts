import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// import { UsersModule } from './users/users.module';
import { CoursesModule } from './courses/courses.module';
import { LoggerService } from './common/logger/logger.service';
import { CommonModule } from './common/common.module';
import { ProductsModule } from './products/products.module';
import { PriceService } from './products/price/price.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [UsersModule, CoursesModule, CommonModule, ProductsModule, AuthModule, TasksModule],
  controllers: [AppController],
  providers: [AppService, LoggerService, PriceService],
})
export class AppModule {
  
}
