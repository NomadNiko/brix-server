import { Cocktail, Ingredient, Instruction } from '../../../../domain/cocktail';
import {
  CocktailSchemaClass,
  IngredientSchema,
  InstructionSchema,
} from '../entities/cocktail.schema';

export class CocktailMapper {
  static toDomain(raw: CocktailSchemaClass): Cocktail {
    const domainEntity = new Cocktail();
    domainEntity.id = raw._id.toString();
    domainEntity.name = raw.name;
    domainEntity.slug = raw.slug;
    domainEntity.description = raw.description;
    domainEntity.category = raw.category;
    domainEntity.glassware = raw.glassware;
    domainEntity.imageUrl = raw.imageUrl;
    domainEntity.notes = raw.notes;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    domainEntity.ingredients = (raw.ingredients || []).map((ing) => {
      const ingredient = new Ingredient();
      ingredient.name = ing.name;
      ingredient.type = ing.type;
      ingredient.amount = ing.amount;
      ingredient.unitType = ing.unitType;
      ingredient.quantity = ing.quantity;
      ingredient.displayNote = ing.displayNote;
      return ingredient;
    });

    domainEntity.instructions = (raw.instructions || []).map((inst) => {
      const instruction = new Instruction();
      instruction.step = inst.step;
      instruction.text = inst.text;
      return instruction;
    });

    return domainEntity;
  }

  static toPersistence(domainEntity: Cocktail): CocktailSchemaClass {
    const persistenceSchema = new CocktailSchemaClass();

    if (domainEntity.id && typeof domainEntity.id === 'string') {
      persistenceSchema._id = domainEntity.id;
    }

    persistenceSchema.name = domainEntity.name;
    persistenceSchema.slug = domainEntity.slug;
    persistenceSchema.description = domainEntity.description;
    persistenceSchema.category = domainEntity.category;
    persistenceSchema.glassware = domainEntity.glassware;
    persistenceSchema.imageUrl = domainEntity.imageUrl;
    persistenceSchema.notes = domainEntity.notes;
    persistenceSchema.createdAt = domainEntity.createdAt;
    persistenceSchema.updatedAt = domainEntity.updatedAt;

    persistenceSchema.ingredients = (domainEntity.ingredients || []).map(
      (ing) => {
        const schema = new IngredientSchema();
        schema.name = ing.name;
        schema.type = ing.type;
        schema.amount = ing.amount;
        schema.unitType = ing.unitType;
        schema.quantity = ing.quantity;
        schema.displayNote = ing.displayNote;
        return schema;
      },
    );

    persistenceSchema.instructions = (domainEntity.instructions || []).map(
      (inst) => {
        const schema = new InstructionSchema();
        schema.step = inst.step;
        schema.text = inst.text;
        return schema;
      },
    );

    return persistenceSchema;
  }
}
