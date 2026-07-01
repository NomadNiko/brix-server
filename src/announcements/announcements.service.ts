import { Injectable } from '@nestjs/common';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';
import { AnnouncementRepository } from './infrastructure/persistence/announcement.repository';
import { Announcement, AnnouncementPoster } from './domain/announcement';
import { NullableType } from '../utils/types/nullable.type';
import { SortAnnouncementDto } from './dto/query-announcement.dto';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { User } from '../users/domain/user';

@Injectable()
export class AnnouncementsService {
  constructor(
    private readonly announcementsRepository: AnnouncementRepository,
  ) {}

  async create(
    createAnnouncementDto: CreateAnnouncementDto,
    user: User,
  ): Promise<Announcement> {
    const poster = new AnnouncementPoster();
    poster.id = user.id.toString();
    poster.firstName = user.firstName;
    poster.lastName = user.lastName;

    return this.announcementsRepository.create({
      title: createAnnouncementDto.title,
      message: createAnnouncementDto.message,
      imageUrl: createAnnouncementDto.imageUrl ?? null,
      date: createAnnouncementDto.date
        ? new Date(createAnnouncementDto.date)
        : new Date(),
      poster,
    });
  }

  findManyWithPagination({
    sortOptions,
    paginationOptions,
  }: {
    sortOptions?: SortAnnouncementDto[] | null;
    paginationOptions: IPaginationOptions;
  }): Promise<Announcement[]> {
    return this.announcementsRepository.findManyWithPagination({
      sortOptions,
      paginationOptions,
    });
  }

  findById(id: Announcement['id']): Promise<NullableType<Announcement>> {
    return this.announcementsRepository.findById(id);
  }

  async update(
    id: Announcement['id'],
    updateAnnouncementDto: UpdateAnnouncementDto,
  ): Promise<Announcement | null> {
    const payload: Partial<Announcement> = {};

    if (updateAnnouncementDto.title !== undefined) {
      payload.title = updateAnnouncementDto.title;
    }
    if (updateAnnouncementDto.message !== undefined) {
      payload.message = updateAnnouncementDto.message;
    }
    if (updateAnnouncementDto.imageUrl !== undefined) {
      payload.imageUrl = updateAnnouncementDto.imageUrl;
    }
    if (updateAnnouncementDto.date !== undefined) {
      payload.date = new Date(updateAnnouncementDto.date);
    }

    return this.announcementsRepository.update(id, payload);
  }

  async remove(id: Announcement['id']): Promise<void> {
    await this.announcementsRepository.remove(id);
  }
}
