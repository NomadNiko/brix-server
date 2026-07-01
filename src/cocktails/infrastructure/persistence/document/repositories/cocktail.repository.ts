import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter } from 'mongoose';

import { NullableType } from '../../../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';
import { Cocktail } from '../../../../domain/cocktail';
import { CocktailRepository } from '../../cocktail.repository';
import { CocktailSchemaClass } from '../entities/cocktail.schema';
import { CocktailMapper } from '../mappers/cocktail.mapper';
import {
  FilterCocktailDto,
  SortCocktailDto,
} from '../../../../dto/query-cocktail.dto';

@Injectable()
export class CocktailsDocumentRepository implements CocktailRepository {
  constructor(
    @InjectModel(CocktailSchemaClass.name)
    private readonly cocktailsModel: Model<CocktailSchemaClass>,
  ) {}

  async create(data: Cocktail): Promise<Cocktail> {
    const persistenceModel = CocktailMapper.toPersistence(data);
    const createdCocktail = new this.cocktailsModel(persistenceModel);
    const cocktailObject = await createdCocktail.save();
    return CocktailMapper.toDomain(cocktailObject);
  }

  async findManyWithPagination({
    filterOptions,
    sortOptions,
    paginationOptions,
  }: {
    filterOptions?: FilterCocktailDto | null;
    sortOptions?: SortCocktailDto[] | null;
    paginationOptions: IPaginationOptions;
  }): Promise<Cocktail[]> {
    const where: QueryFilter<CocktailSchemaClass> = {};

    if (filterOptions?.category) {
      where.category = filterOptions.category;
    }

    if (filterOptions?.search) {
      where.name = { $regex: filterOptions.search, $options: 'i' };
    }

    const cocktailObjects = await this.cocktailsModel
      .find(where)
      .sort(
        sortOptions?.reduce(
          (accumulator, sort) => ({
            ...accumulator,
            [sort.orderBy === 'id' ? '_id' : sort.orderBy]:
              sort.order.toUpperCase() === 'ASC' ? 1 : -1,
          }),
          {},
        ),
      )
      .skip((paginationOptions.page - 1) * paginationOptions.limit)
      .limit(paginationOptions.limit);

    return cocktailObjects.map((obj) => CocktailMapper.toDomain(obj));
  }

  async findById(id: Cocktail['id']): Promise<NullableType<Cocktail>> {
    const cocktailObject = await this.cocktailsModel.findById(id);
    return cocktailObject ? CocktailMapper.toDomain(cocktailObject) : null;
  }

  async findBySlug(slug: Cocktail['slug']): Promise<NullableType<Cocktail>> {
    const cocktailObject = await this.cocktailsModel.findOne({ slug });
    return cocktailObject ? CocktailMapper.toDomain(cocktailObject) : null;
  }

  async update(
    id: Cocktail['id'],
    payload: Partial<Cocktail>,
  ): Promise<Cocktail | null> {
    const clonedPayload = { ...payload };
    delete clonedPayload.id;

    const filter = { _id: id.toString() };
    const existing = await this.cocktailsModel.findOne(filter);

    if (!existing) {
      return null;
    }

    const cocktailObject = await this.cocktailsModel.findOneAndUpdate(
      filter,
      CocktailMapper.toPersistence({
        ...CocktailMapper.toDomain(existing),
        ...clonedPayload,
      }),
      { new: true },
    );

    return cocktailObject ? CocktailMapper.toDomain(cocktailObject) : null;
  }

  async remove(id: Cocktail['id']): Promise<void> {
    await this.cocktailsModel.deleteOne({ _id: id.toString() });
  }
}
