import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Transform, Type, plainToInstance } from 'class-transformer';
import { Cocktail } from '../domain/cocktail';

export class FilterCocktailDto {
  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @IsString()
  category?: string | null;

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @IsString()
  search?: string | null;
}

export class SortCocktailDto {
  @ApiProperty()
  @Type(() => String)
  @IsString()
  orderBy: keyof Cocktail;

  @ApiProperty()
  @IsString()
  order: string;
}

export class QueryCocktailDto {
  @ApiPropertyOptional()
  @Transform(({ value }) => (value ? Number(value) : 1))
  @IsNumber()
  @IsOptional()
  page?: number;

  @ApiPropertyOptional()
  @Transform(({ value }) => (value ? Number(value) : 10))
  @IsNumber()
  @IsOptional()
  limit?: number;

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @Transform(({ value }) =>
    value ? plainToInstance(FilterCocktailDto, JSON.parse(value)) : undefined,
  )
  @ValidateNested()
  @Type(() => FilterCocktailDto)
  filters?: FilterCocktailDto | null;

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @Transform(({ value }) => {
    return value
      ? plainToInstance(SortCocktailDto, JSON.parse(value))
      : undefined;
  })
  @ValidateNested({ each: true })
  @Type(() => SortCocktailDto)
  sort?: SortCocktailDto[] | null;
}
