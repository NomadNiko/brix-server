import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Cocktail } from '../../domain/cocktail';
import { FilterCocktailDto, SortCocktailDto } from '../../dto/query-cocktail.dto';

export abstract class CocktailRepository {
  abstract create(
    data: Omit<Cocktail, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Cocktail>;

  abstract findManyWithPagination({
    filterOptions,
    sortOptions,
    paginationOptions,
  }: {
    filterOptions?: FilterCocktailDto | null;
    sortOptions?: SortCocktailDto[] | null;
    paginationOptions: IPaginationOptions;
  }): Promise<Cocktail[]>;

  abstract findById(id: Cocktail['id']): Promise<NullableType<Cocktail>>;

  abstract findBySlug(slug: Cocktail['slug']): Promise<NullableType<Cocktail>>;

  abstract update(
    id: Cocktail['id'],
    payload: DeepPartial<Cocktail>,
  ): Promise<Cocktail | null>;

  abstract remove(id: Cocktail['id']): Promise<void>;
}
