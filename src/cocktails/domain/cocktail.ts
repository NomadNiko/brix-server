import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Ingredient {
  @ApiProperty({ example: 'Bourbon' })
  name: string;

  @ApiProperty({ enum: ['measured', 'garnish'], example: 'measured' })
  type: 'measured' | 'garnish';

  @ApiPropertyOptional({ example: 60 })
  amount?: number;

  @ApiPropertyOptional({ enum: ['volume', 'weight'], example: 'volume' })
  unitType?: 'volume' | 'weight';

  @ApiPropertyOptional({ example: '2 dashes' })
  quantity?: string;

  @ApiPropertyOptional({ example: 'Buffalo Trace preferred' })
  displayNote?: string | null;
}

export class Instruction {
  @ApiProperty({ example: 1 })
  step: number;

  @ApiProperty({ example: 'Add bourbon, simple syrup, and bitters to a mixing glass.' })
  text: string;
}

export class Cocktail {
  @ApiProperty({ type: String })
  id: string;

  @ApiProperty({ example: 'Old Fashioned' })
  name: string;

  @ApiProperty({ example: 'old-fashioned' })
  slug: string;

  @ApiPropertyOptional({ example: 'A classic whiskey cocktail built directly in the glass.' })
  description?: string | null;

  @ApiPropertyOptional({ example: 'Whiskey' })
  category?: string | null;

  @ApiProperty({ example: 'Rocks Glass' })
  glassware: string;

  @ApiPropertyOptional({ example: 'https://example.com/images/old-fashioned.jpg' })
  imageUrl?: string | null;

  @ApiProperty({ type: [Ingredient] })
  ingredients: Ingredient[];

  @ApiProperty({ type: [Instruction] })
  instructions: Instruction[];

  @ApiPropertyOptional({ example: 'Can sub demerara syrup for a richer flavor.' })
  notes?: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
