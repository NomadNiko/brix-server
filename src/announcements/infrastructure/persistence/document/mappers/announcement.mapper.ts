import { Announcement, AnnouncementPoster } from '../../../../domain/announcement';
import {
  AnnouncementSchemaClass,
  PosterSchema,
} from '../entities/announcement.schema';

export class AnnouncementMapper {
  static toDomain(raw: AnnouncementSchemaClass): Announcement {
    const domainEntity = new Announcement();
    domainEntity.id = raw._id.toString();
    domainEntity.title = raw.title;
    domainEntity.message = raw.message;
    domainEntity.imageUrl = raw.imageUrl;
    domainEntity.date = raw.date;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    if (raw.poster) {
      const poster = new AnnouncementPoster();
      poster.id = raw.poster._id;
      poster.firstName = raw.poster.firstName;
      poster.lastName = raw.poster.lastName;
      domainEntity.poster = poster;
    }

    return domainEntity;
  }

  static toPersistence(domainEntity: Announcement): AnnouncementSchemaClass {
    const persistenceSchema = new AnnouncementSchemaClass();

    if (domainEntity.id && typeof domainEntity.id === 'string') {
      persistenceSchema._id = domainEntity.id;
    }

    persistenceSchema.title = domainEntity.title;
    persistenceSchema.message = domainEntity.message;
    persistenceSchema.imageUrl = domainEntity.imageUrl;
    persistenceSchema.date = domainEntity.date;
    persistenceSchema.createdAt = domainEntity.createdAt;
    persistenceSchema.updatedAt = domainEntity.updatedAt;

    if (domainEntity.poster) {
      const poster = new PosterSchema();
      poster._id = domainEntity.poster.id;
      poster.firstName = domainEntity.poster.firstName;
      poster.lastName = domainEntity.poster.lastName;
      persistenceSchema.poster = poster;
    }

    return persistenceSchema;
  }
}
