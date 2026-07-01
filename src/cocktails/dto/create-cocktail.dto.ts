import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
  Min,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateIngredientDto {
  @ApiProperty({ example: 'Bourbon' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ enum: ['measured', 'garnish'], example: 'measured' })
  @IsEnum(['measured', 'garnish'])
  type: 'measured' | 'garnish';

  @ApiPropertyOptional({ example: 60 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  amount?: number;

  @ApiPropertyOptional({ enum: ['volume', 'weight'], example: 'volume' })
  @IsOptional()
  @IsEnum(['volume', 'weight'])
  unitType?: 'volume' | 'weight';

  @ApiPropertyOptional({ example: '2 dashes' })
  @IsOptional()
  @IsString()
  quantity?: string;

  @ApiPropertyOptional({ example: 'Buffalo Trace preferred' })
  @IsOptional()
  @IsString()
  displayNote?: string | null;
}

export class CreateInstructionDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  step: number;

  @ApiProperty({ example: 'Add bourbon, simple syrup, and bitters to a mixing glass.' })
  @IsString()
  @IsNotEmpty()
  text: string;
}

export class CreateCocktailDto {
  @ApiProperty({ example: 'Old Fashioned' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ example: 'A classic whiskey cocktail built directly in the glass.' })
  @IsOptional()
  @IsString()
  description?: string | null;

  @ApiPropertyOptional({ example: 'Whiskey' })
  @IsOptional()
  @IsString()
  category?: string | null;

  @ApiProperty({ example: 'Rocks Glass' })
  @IsString()
  @IsNotEmpty()
  glassware: string;

  @ApiPropertyOptional({ example: 'https://example.com/images/old-fashioned.jpg' })
  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @ApiProperty({ type: [CreateIngredientDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateIngredientDto)
  ingredients: CreateIngredientDto[];

  @ApiProperty({ type: [CreateInstructionDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateInstructionDto)
  instructions: CreateInstructionDto[];

  @ApiPropertyOptional({ example: 'Can sub demerara syrup for a richer flavor.' })
  @IsOptional()
  @IsString()
  notes?: string | null;
}
