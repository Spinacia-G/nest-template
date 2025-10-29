import { IsString, IsOptional, IsNumber, Length } from 'class-validator';

export class CreateSampleDto {
  @IsString()
  @Length(2, 32)
  name: string;

  @IsOptional()
  @IsString()
  detail?: string;

  @IsNumber()
  count: number;
}
