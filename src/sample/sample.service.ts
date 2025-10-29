import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSampleDto } from './dto/create-sample.dto';
import { UpdateSampleDto } from './dto/update-sample.dto';
import type { SampleType } from './sample.types';
import * as path from 'path';
import * as fs from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class SampleService {
  private items: SampleType[] = [];
  private readonly filePath = path.join(process.cwd(), 'data', 'sample.log');
  private writeLock: Promise<void> = Promise.resolve();

  constructor() {
    void this.loadFromFile();
  }

  private async ensureDir() {
    const dir = path.dirname(this.filePath);
    await fs.mkdir(dir, { recursive: true });
  }

  private async loadFromFile(): Promise<void> {
    try {
      const content = await fs.readFile(this.filePath, { encoding: 'utf8' });
      const parsed = JSON.parse(content) as SampleType[];
      if (Array.isArray(parsed)) this.items = parsed;
      else this.items = [];
    } catch {
      this.items = [];
    }
  }

  private saveToFile(): Promise<void> {
    this.writeLock = this.writeLock
      .then(async () => {
        const data = JSON.stringify(this.items, null, 2);
        await this.ensureDir();
        const tmpPath = `${this.filePath}.tmp`;
        await fs.writeFile(tmpPath, data, { encoding: 'utf8' });
        await fs.rename(tmpPath, this.filePath);
      })
      .catch((err) => {
        console.error('Failed to save sample file:', err);
      });
    return this.writeLock;
  }

  create(dto: CreateSampleDto): SampleType {
    const now = new Date().toISOString();
    const item: SampleType = {
      id: uuidv4(),
      name: dto.name,
      detail: dto.detail ?? '',
      count: dto.count,
      create_time: now,
      update_time: now,
    };
    this.items.push(item);
    void this.saveToFile();
    return item;
  }

  findAll(
    page = 1,
    pageSize = 10,
    options?: { sort?: 'create_time' | 'update_time'; order?: 'asc' | 'desc' },
  ): { items: SampleType[]; total: number; page: number; pageSize: number } {
    const list = [...this.items];
    if (options?.sort) {
      const key = options.sort;
      const dir = options.order === 'asc' ? 1 : -1;
      list.sort((a, b) => {
        if (a[key] === b[key]) return 0;
        return a[key] < b[key] ? -1 * dir : 1 * dir;
      });
    }
    const total = list.length;
    const start = (page - 1) * pageSize;
    const paged = list.slice(start, start + pageSize);
    return { items: paged, total, page, pageSize };
  }

  findOne(id: string): SampleType {
    const it = this.items.find((x) => x.id === id);
    if (!it) throw new NotFoundException(`Sample ${id} not found`);
    return it;
  }

  update(id: string, dto: UpdateSampleDto): SampleType {
    const idx = this.items.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException(`Sample ${id} not found`);
    const existing = this.items[idx];
    const updated: SampleType = {
      ...existing,
      ...(dto.name !== undefined ? { name: dto.name } : {}),
      ...(dto.detail !== undefined ? { detail: dto.detail } : {}),
      ...(dto.count !== undefined ? { count: dto.count } : {}),
      update_time: new Date().toISOString(),
    };
    this.items[idx] = updated;
    void this.saveToFile();
    return updated;
  }

  remove(id: string): void {
    const idx = this.items.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException(`Sample ${id} not found`);
    this.items.splice(idx, 1);
    void this.saveToFile();
  }
}
