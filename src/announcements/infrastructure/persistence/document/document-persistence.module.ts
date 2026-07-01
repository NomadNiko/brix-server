import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  AnnouncementSchemaClass,
  AnnouncementSchema,
} from './entities/announcement.schema';
import { AnnouncementRepository } from '../announcement.repository';
import { AnnouncementsDocumentRepository } from './repositories/announcement.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AnnouncementSchemaClass.name, schema: AnnouncementSchema },
    ]),
  ],
  providers: [
    {
      provide: AnnouncementRepository,
      useClass: AnnouncementsDocumentRepository,
    },
  ],
  exports: [AnnouncementRepository],
})
export class DocumentAnnouncementPersistenceModule {}
