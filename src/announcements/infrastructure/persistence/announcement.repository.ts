import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Announcement } from '../../domain/announcement';
import { SortAnnouncementDto } from '../../dto/query-announcement.dto';

export abstract class AnnouncementRepository {
  abstract create(
    data: Omit<Announcement, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Announcement>;

  abstract findManyWithPagination({
    sortOptions,
    paginationOptions,
  }: {
    sortOptions?: SortAnnouncementDto[] | null;
    paginationOptions: IPaginationOptions;
  }): Promise<Announcement[]>;

  abstract findById(
    id: Announcement['id'],
  ): Promise<NullableType<Announcement>>;

  abstract update(
    id: Announcement['id'],
    payload: Partial<Announcement>,
  ): Promise<Announcement | null>;

  abstract remove(id: Announcement['id']): Promise<void>;
}
