import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { now, HydratedDocument } from 'mongoose';
import { EntityDocumentHelper } from '../../../../../utils/document-entity-helper';

export type AnnouncementSchemaDocument =
  HydratedDocument<AnnouncementSchemaClass>;

@Schema({ _id: false })
export class PosterSchema {
  @Prop({ type: String, required: true })
  _id: string;

  @Prop({ type: String })
  firstName?: string | null;

  @Prop({ type: String })
  lastName?: string | null;
}

export const PosterSchemaDefinition = SchemaFactory.createForClass(PosterSchema);

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    getters: true,
  },
})
export class AnnouncementSchemaClass extends EntityDocumentHelper {
  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: String, required: true })
  message: string;

  @Prop({ type: PosterSchemaDefinition, required: true })
  poster: PosterSchema;

  @Prop({ type: String, default: null })
  imageUrl?: string | null;

  @Prop({ type: Date, required: true })
  date: Date;

  @Prop({ default: now })
  createdAt: Date;

  @Prop({ default: now })
  updatedAt: Date;
}

export const AnnouncementSchema =
  SchemaFactory.createForClass(AnnouncementSchemaClass);

AnnouncementSchema.index({ date: -1 });
