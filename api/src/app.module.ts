import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ResourcesModule } from './resources/resources.module.js';
import { CarePlansModule } from './care-plans/care-plans.module.js';
import { SupportRequestsModule } from './support-requests/support-requests.module.js';
import { BookingsModule } from './bookings/bookings.module.js';

@Module({
  imports: [
    // Load environment variables from .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Database connection
    PrismaModule,

    // Application modules
    AuthModule,
    ResourcesModule,
    CarePlansModule,
    SupportRequestsModule,
    BookingsModule,
  ],
})
export class AppModule {}
