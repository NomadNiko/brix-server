import { ApiProperty } from '@nestjs/swagger';
import { Allow } from 'class-validator';
import { Transform } from 'class-transformer';
import fileConfig from '../config/file.config';
import { FileConfig, FileDriver } from '../config/file-config.type';

import { AppConfig } from '../../config/app-config.type';
import appConfig from '../../config/app.config';

export class FileType {
  @ApiProperty({
    type: String,
    example: 'cbcfa8b8-3a25-4adb-a9c6-e325f0d0f3ae',
  })
  @Allow()
  id: string;

  @ApiProperty({
    type: String,
    example: 'https://example.com/path/to/file.jpg',
  })
  @Transform(
    ({ value }) => {
      // If the stored value is already an absolute URL (e.g. external image
      // or an already-resolved public S3 URL), return it untouched.
      if (typeof value === 'string' && /^https?:\/\//i.test(value)) {
        return value;
      }

      if ((fileConfig() as FileConfig).driver === FileDriver.LOCAL) {
        return (appConfig() as AppConfig).backendDomain + value;
      } else if (
        [FileDriver.S3_PRESIGNED, FileDriver.S3].includes(
          (fileConfig() as FileConfig).driver,
        )
      ) {
        // Return a permanent, public (unsigned) S3 URL.
        // Requires the bucket/objects to be publicly readable.
        const bucket = (fileConfig() as FileConfig).awsDefaultS3Bucket ?? '';
        const region = (fileConfig() as FileConfig).awsS3Region ?? '';
        return `https://${bucket}.s3.${region}.amazonaws.com/${value}`;
      }

      return value;
    },
    {
      toPlainOnly: true,
    },
  )
  path: string;
}
