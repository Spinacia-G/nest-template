import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { SampleService } from './sample.service';
import type { SampleType } from './sample.types';
import { CreateSampleDto } from './dto/create-sample.dto';
import { UpdateSampleDto } from './dto/update-sample.dto';

@Controller('sample')
export class SampleController {
  constructor(private readonly sampleService: SampleService) {}

  @Post()
  create(@Body() dto: CreateSampleDto): SampleType {
    return this.sampleService.create(dto);
  }

  @Get()
  findAll(
    @Query('page', ParseIntPipe) page = 1,
    @Query('pageSize', ParseIntPipe) pageSize = 10,
    @Query('sort') sort?: 'create_time' | 'update_time',
    @Query('order') order?: 'asc' | 'desc',
  ): { items: SampleType[]; total: number; page: number; pageSize: number } {
    return this.sampleService.findAll(page, pageSize, { sort, order });
  }

  @Get(':id')
  findOne(@Param('id') id: string): SampleType {
    return this.sampleService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSampleDto): SampleType {
    return this.sampleService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): void {
    return this.sampleService.remove(id);
  }
}
