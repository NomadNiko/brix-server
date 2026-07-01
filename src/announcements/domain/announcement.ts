import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AnnouncementPoster {
  @ApiProperty({ type: String })
  id: string;

  @ApiPropertyOptional({ example: 'John' })
  firstName?: string | null;

  @ApiPropertyOptional({ example: 'Doe' })
  lastName?: string | null;
}

export class Announcement {
  @ApiProperty({ type: String })
  id: string;

  @ApiProperty({ example: 'Happy Hour Extended!' })
  title: string;

  @ApiProperty({ example: 'Happy hour will now run from 4-7pm every weekday.' })
  message: string;

  @ApiProperty({ type: AnnouncementPoster })
  poster: AnnouncementPoster;

  @ApiPropertyOptional({ example: 'https://example.com/images/happy-hour.jpg' })
  imageUrl?: string | null;

  @ApiProperty()
  date: Date;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
