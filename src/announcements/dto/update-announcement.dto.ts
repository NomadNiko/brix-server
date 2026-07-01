import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString } from 'class-validator';

export class UpdateAnnouncementDto {
  @ApiPropertyOptional({ example: 'Happy Hour Extended!' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'Happy hour will now run from 4-7pm every weekday.' })
  @IsOptional()
  @IsString()
  message?: string;

  @ApiPropertyOptional({ example: 'https://example.com/images/happy-hour.jpg' })
  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @ApiPropertyOptional({ example: '2026-06-30T12:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  date?: string;
}
