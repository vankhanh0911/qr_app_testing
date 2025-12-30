import { Module } from '@nestjs/common';
import { NextAuthGuard } from './next-auth.guard.js';

@Module({
  providers: [NextAuthGuard],
  exports: [NextAuthGuard]
})
export class AuthModule {}
