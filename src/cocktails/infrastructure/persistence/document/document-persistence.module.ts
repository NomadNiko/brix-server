import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  CocktailSchemaClass,
  CocktailSchema,
} from './entities/cocktail.schema';
import { CocktailRepository } from '../cocktail.repository';
import { CocktailsDocumentRepository } from './repositories/cocktail.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CocktailSchemaClass.name, schema: CocktailSchema },
    ]),
  ],
  providers: [
    {
      provide: CocktailRepository,
      useClass: CocktailsDocumentRepository,
    },
  ],
  exports: [CocktailRepository],
})
export class DocumentCocktailPersistenceModule {}
