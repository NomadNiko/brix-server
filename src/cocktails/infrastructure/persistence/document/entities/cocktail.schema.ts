import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { now, HydratedDocument } from 'mongoose';
import { EntityDocumentHelper } from '../../../../../utils/document-entity-helper';

export type CocktailSchemaDocument = HydratedDocument<CocktailSchemaClass>;

@Schema({ _id: false })
export class IngredientSchema {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, enum: ['measured', 'garnish'], required: true })
  type: 'measured' | 'garnish';

  @Prop({ type: Number })
  amount?: number;

  @Prop({ type: String, enum: ['volume', 'weight'] })
  unitType?: 'volume' | 'weight';

  @Prop({ type: String })
  quantity?: string;

  @Prop({ type: String, default: null })
  displayNote?: string | null;
}

export const IngredientSchemaDefinition = SchemaFactory.createForClass(IngredientSchema);

@Schema({ _id: false })
export class InstructionSchema {
  @Prop({ type: Number, required: true })
  step: number;

  @Prop({ type: String, required: true })
  text: string;
}

export const InstructionSchemaDefinition = SchemaFactory.createForClass(InstructionSchema);

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    getters: true,
  },
})
export class CocktailSchemaClass extends EntityDocumentHelper {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true, unique: true })
  slug: string;

  @Prop({ type: String, default: null })
  description?: string | null;

  @Prop({ type: String, default: null })
  category?: string | null;

  @Prop({ type: String, required: true })
  glassware: string;

  @Prop({ type: String, default: null })
  imageUrl?: string | null;

  @Prop({ type: [IngredientSchemaDefinition], required: true })
  ingredients: IngredientSchema[];

  @Prop({ type: [InstructionSchemaDefinition], required: true })
  instructions: InstructionSchema[];

  @Prop({ type: String, default: null })
  notes?: string | null;

  @Prop({ default: now })
  createdAt: Date;

  @Prop({ default: now })
  updatedAt: Date;
}

export const CocktailSchema = SchemaFactory.createForClass(CocktailSchemaClass);

CocktailSchema.index({ slug: 1 }, { unique: true });
CocktailSchema.index({ name: 1 });
CocktailSchema.index({ category: 1 });
CocktailSchema.index({ 'ingredients.name': 1 });
