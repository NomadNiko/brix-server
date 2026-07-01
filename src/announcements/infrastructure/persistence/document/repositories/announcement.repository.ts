import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { NullableType } from '../../../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';
import { Announcement } from '../../../../domain/announcement';
import { AnnouncementRepository } from '../../announcement.repository';
import { AnnouncementSchemaClass } from '../entities/announcement.schema';
import { AnnouncementMapper } from '../mappers/announcement.mapper';
import { SortAnnouncementDto } from '../../../../dto/query-announcement.dto';

@Injectable()
export class AnnouncementsDocumentRepository implements AnnouncementRepository {
  constructor(
    @InjectModel(AnnouncementSchemaClass.name)
    private readonly announcementsModel: Model<AnnouncementSchemaClass>,
  ) {}

  async create(data: Announcement): Promise<Announcement> {
    const persistenceModel = AnnouncementMapper.toPersistence(data);
    const created = new this.announcementsModel(persistenceModel);
    const obj = await created.save();
    return AnnouncementMapper.toDomain(obj);
  }

  async findManyWithPagination({
    sortOptions,
    paginationOptions,
  }: {
    sortOptions?: SortAnnouncementDto[] | null;
    paginationOptions: IPaginationOptions;
  }): Promise<Announcement[]> {
    const defaultSort = { date: -1 as const };

    const sortObj = sortOptions?.reduce(
      (accumulator, sort) => ({
        ...accumulator,
        [sort.orderBy === 'id' ? '_id' : sort.orderBy]:
          sort.order.toUpperCase() === 'ASC' ? 1 : -1,
      }),
      {},
    );

    const objects = await this.announcementsModel
      .find()
      .sort(sortObj && Object.keys(sortObj).length > 0 ? sortObj : defaultSort)
      .skip((paginationOptions.page - 1) * paginationOptions.limit)
      .limit(paginationOptions.limit);

    return objects.map((obj) => AnnouncementMapper.toDomain(obj));
  }

  async findById(id: Announcement['id']): Promise<NullableType<Announcement>> {
    const obj = await this.announcementsModel.findById(id);
    return obj ? AnnouncementMapper.toDomain(obj) : null;
  }

  async update(
    id: Announcement['id'],
    payload: Partial<Announcement>,
  ): Promise<Announcement | null> {
    const clonedPayload = { ...payload };
    delete clonedPayload.id;

    const filter = { _id: id.toString() };
    const existing = await this.announcementsModel.findOne(filter);

    if (!existing) {
      return null;
    }

    const obj = await this.announcementsModel.findOneAndUpdate(
      filter,
      AnnouncementMapper.toPersistence({
        ...AnnouncementMapper.toDomain(existing),
        ...clonedPayload,
      }),
      { new: true },
    );

    return obj ? AnnouncementMapper.toDomain(obj) : null;
  }

  async remove(id: Announcement['id']): Promise<void> {
    await this.announcementsModel.deleteOne({ _id: id.toString() });
  }
}
