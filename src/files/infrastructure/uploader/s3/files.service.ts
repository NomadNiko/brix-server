import {
  HttpStatus,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { randomStringGenerator } from '@nestjs/common/utils/random-string-generator.util';
import sharp from 'sharp';

import { FileRepository } from '../../persistence/file.repository';
import { FileType } from '../../../domain/file';
import { AllConfigType } from '../../../../config/config.type';
import { CropImageDto } from './dto/crop-image.dto';

@Injectable()
export class FilesS3Service {
  private readonly s3: S3Client;
  private readonly bucket: string;

  constructor(
    private readonly fileRepository: FileRepository,
    private readonly configService: ConfigService<AllConfigType>,
  ) {
    this.s3 = new S3Client({
      region: configService.getOrThrow('file.awsS3Region', { infer: true }),
      credentials: {
        accessKeyId: configService.getOrThrow('file.accessKeyId', {
          infer: true,
        }),
        secretAccessKey: configService.getOrThrow('file.secretAccessKey', {
          infer: true,
        }),
      },
    });
    this.bucket = configService.getOrThrow('file.awsDefaultS3Bucket', {
      infer: true,
    });
  }

  async create(file: Express.MulterS3.File): Promise<{ file: FileType }> {
    if (!file) {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          file: 'selectFile',
        },
      });
    }

    return {
      file: await this.fileRepository.create({
        path: file.key,
      }),
    };
  }

  /**
   * Fetches an image from a URL server-side (no browser CORS restrictions),
   * crops it to the given rectangle, uploads the result to S3, and returns
   * the stored file entity (which serializes to a public URL).
   */
  async cropFromUrl(dto: CropImageDto): Promise<{ file: FileType }> {
    let sourceBuffer: Buffer;

    try {
      const response = await fetch(dto.imageUrl);
      if (!response.ok) {
        throw new Error(`Fetch failed with status ${response.status}`);
      }
      const arrayBuffer = await response.arrayBuffer();
      sourceBuffer = Buffer.from(arrayBuffer);
    } catch {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          imageUrl: 'couldNotFetchImage',
        },
      });
    }

    let croppedBuffer: Buffer;
    try {
      const image = sharp(sourceBuffer);
      const metadata = await image.metadata();

      // Clamp crop rectangle to the actual image bounds to avoid sharp errors.
      const imgWidth = metadata.width ?? 0;
      const imgHeight = metadata.height ?? 0;

      const left = Math.max(0, Math.min(Math.round(dto.x), imgWidth - 1));
      const top = Math.max(0, Math.min(Math.round(dto.y), imgHeight - 1));
      const width = Math.max(
        1,
        Math.min(Math.round(dto.width), imgWidth - left),
      );
      const height = Math.max(
        1,
        Math.min(Math.round(dto.height), imgHeight - top),
      );

      croppedBuffer = await image
        .extract({ left, top, width, height })
        .jpeg({ quality: 90 })
        .toBuffer();
    } catch {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          imageUrl: 'couldNotProcessImage',
        },
      });
    }

    const key = `${randomStringGenerator()}.jpg`;

    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: croppedBuffer,
          ContentType: 'image/jpeg',
        }),
      );
    } catch {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          imageUrl: 'couldNotUploadImage',
        },
      });
    }

    return {
      file: await this.fileRepository.create({
        path: key,
      }),
    };
  }
}
