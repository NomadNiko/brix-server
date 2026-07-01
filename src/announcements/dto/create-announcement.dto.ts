import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateAnnouncementDto {
  @ApiProperty({ example: 'Happy Hour Extended!' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Happy hour will now run from 4-7pm every weekday.' })
  @IsString()
  @IsNotEmpty()
  message: string;

  @ApiPropertyOptional({ example: 'https://example.com/images/happy-hour.jpg' })
  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @ApiPropertyOptional({ example: '2026-06-30T12:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  date?: string;
}
