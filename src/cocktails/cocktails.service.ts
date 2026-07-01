import {
  HttpStatus,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import { CreateCocktailDto } from './dto/create-cocktail.dto';
import { UpdateCocktailDto } from './dto/update-cocktail.dto';
import { CocktailRepository } from './infrastructure/persistence/cocktail.repository';
import { Cocktail } from './domain/cocktail';
import { NullableType } from '../utils/types/nullable.type';
import { FilterCocktailDto, SortCocktailDto } from './dto/query-cocktail.dto';
import { IPaginationOptions } from '../utils/types/pagination-options';

@Injectable()
export class CocktailsService {
  constructor(private readonly cocktailsRepository: CocktailRepository) {}

  async create(createCocktailDto: CreateCocktailDto): Promise<Cocktail> {
    const slug = this.generateSlug(createCocktailDto.name);

    const existingCocktail = await this.cocktailsRepository.findBySlug(slug);
    if (existingCocktail) {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          name: 'cocktailWithThisNameAlreadyExists',
        },
      });
    }

    return this.cocktailsRepository.create({
      name: createCocktailDto.name,
      slug,
      description: createCocktailDto.description ?? null,
      category: createCocktailDto.category ?? null,
      glassware: createCocktailDto.glassware,
      imageUrl: createCocktailDto.imageUrl ?? null,
      ingredients: createCocktailDto.ingredients,
      instructions: createCocktailDto.instructions,
      notes: createCocktailDto.notes ?? null,
    });
  }

  findManyWithPagination({
    filterOptions,
    sortOptions,
    paginationOptions,
  }: {
    filterOptions?: FilterCocktailDto | null;
    sortOptions?: SortCocktailDto[] | null;
    paginationOptions: IPaginationOptions;
  }): Promise<Cocktail[]> {
    return this.cocktailsRepository.findManyWithPagination({
      filterOptions,
      sortOptions,
      paginationOptions,
    });
  }

  findById(id: Cocktail['id']): Promise<NullableType<Cocktail>> {
    return this.cocktailsRepository.findById(id);
  }

  findBySlug(slug: Cocktail['slug']): Promise<NullableType<Cocktail>> {
    return this.cocktailsRepository.findBySlug(slug);
  }

  async update(
    id: Cocktail['id'],
    updateCocktailDto: UpdateCocktailDto,
  ): Promise<Cocktail | null> {
    const payload: Partial<Cocktail> = {};

    if (updateCocktailDto.name !== undefined) {
      payload.name = updateCocktailDto.name;
      payload.slug = this.generateSlug(updateCocktailDto.name);

      const existingCocktail = await this.cocktailsRepository.findBySlug(
        payload.slug,
      );
      if (existingCocktail && existingCocktail.id !== id) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            name: 'cocktailWithThisNameAlreadyExists',
          },
        });
      }
    }

    if (updateCocktailDto.description !== undefined) {
      payload.description = updateCocktailDto.description;
    }
    if (updateCocktailDto.category !== undefined) {
      payload.category = updateCocktailDto.category;
    }
    if (updateCocktailDto.glassware !== undefined) {
      payload.glassware = updateCocktailDto.glassware;
    }
    if (updateCocktailDto.imageUrl !== undefined) {
      payload.imageUrl = updateCocktailDto.imageUrl;
    }
    if (updateCocktailDto.ingredients !== undefined) {
      payload.ingredients = updateCocktailDto.ingredients;
    }
    if (updateCocktailDto.instructions !== undefined) {
      payload.instructions = updateCocktailDto.instructions;
    }
    if (updateCocktailDto.notes !== undefined) {
      payload.notes = updateCocktailDto.notes;
    }

    return this.cocktailsRepository.update(id, payload);
  }

  async remove(id: Cocktail['id']): Promise<void> {
    await this.cocktailsRepository.remove(id);
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/-+/g, '-');
  }
}
