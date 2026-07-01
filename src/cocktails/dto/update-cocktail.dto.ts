import { PartialType, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateCocktailDto } from './create-cocktail.dto';
import {
  IsArray,
  IsOptional,
  IsString,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateIngredientDto, CreateInstructionDto } from './create-cocktail.dto';

export class UpdateCocktailDto extends PartialType(CreateCocktailDto) {
  @ApiPropertyOptional({ example: 'Old Fashioned' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'Rocks Glass' })
  @IsOptional()
  @IsString()
  glassware?: string;

  @ApiPropertyOptional({ type: [CreateIngredientDto] })
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateIngredientDto)
  ingredients?: CreateIngredientDto[];

  @ApiPropertyOptional({ type: [CreateInstructionDto] })
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateInstructionDto)
  instructions?: CreateInstructionDto[];
}
