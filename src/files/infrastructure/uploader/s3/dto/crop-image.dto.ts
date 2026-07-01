import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CropImageDto {
  @ApiProperty({ example: 'https://example.com/image.jpg' })
  @IsString()
  @IsNotEmpty()
  imageUrl: string;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @Min(0)
  x: number;

  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(0)
  y: number;

  @ApiProperty({ example: 400 })
  @IsNumber()
  @Min(1)
  width: number;

  @ApiProperty({ example: 400 })
  @IsNumber()
  @Min(1)
  height: number;
}
