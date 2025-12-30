import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { PresetService } from './preset.service.js';
import { NextAuthGuard } from '../auth/next-auth.guard.js';
import { CurrentUser } from '../common/decorators/user.decorator.js';
import type { User } from '../types/user.js';
import { CreatePresetDto } from './dto/create-preset.dto.js';
import { UpdatePresetDto } from './dto/update-preset.dto.js';

@Controller('presets')
@UseGuards(NextAuthGuard)
export class PresetController {
  constructor(@Inject(PresetService) private readonly presetService: PresetService) {}

  @Get()
  list(@CurrentUser() user: User) {
    return this.presetService.list(user.id);
  }

  @Post()
  create(@CurrentUser() user: User, @Body() dto: CreatePresetDto) {
    return this.presetService.create(user.id, user.email, dto);
  }

  @Get(':id')
  getOne(@CurrentUser() user: User, @Param('id') id: string) {
    return this.presetService.getById(user.id, id);
  }

  @Patch(':id')
  update(@CurrentUser() user: User, @Param('id') id: string, @Body() dto: UpdatePresetDto) {
    return this.presetService.update(user.id, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: User, @Param('id') id: string) {
    return this.presetService.remove(user.id, id);
  }
}
