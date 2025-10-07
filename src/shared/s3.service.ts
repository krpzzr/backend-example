// src/shared/s3.service.ts
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3 } from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import * as mime from 'mime-types';

@Injectable()
export class S3Service {
  private s3: S3;
  private bucket: string;

  constructor(private configService: ConfigService) {
    this.bucket = this.configService.get<string>('S3_BUCKET');
    
    this.s3 = new S3({
      accessKeyId: this.configService.get<string>('S3_ACCESS_KEY_ID'),
      secretAccessKey: this.configService.get<string>('S3_SECRET_ACCESS_KEY'),
      endpoint: this.configService.get<string>('S3_ENDPOINT'),
      s3ForcePathStyle: true,
      region: this.configService.get<string>('S3_REGION'),
      apiVersion: 'latest',
    });
  }

  async uploadFile(buffer: Buffer, originalName: string): Promise<string> {
    const extension = mime.extension(mime.lookup(originalName) || 'application/octet-stream') || 'bin';
    const fileName = `${uuidv4()}.${extension}`;

    const uploadParams = {
      Bucket: this.bucket,
      Key: fileName,
      Body: buffer,
      ContentType: mime.lookup(extension) || 'application/octet-stream',
      ACL: 'public-read',
    };

    try {
      await this.s3.upload(uploadParams).promise();
      return `https://s3.twcstorage.ru/${this.bucket}/${fileName}`;
    } catch (error) {
      console.error('Error uploading file to S3:', error);
      throw new InternalServerErrorException('Failed to upload file to S3');
    }
  }

  async listObjects(): Promise<any> {
    const listParams = {
      Bucket: this.bucket,
    };

    try {
      const res = await this.s3.listObjects(listParams).promise();
      return res;
    } catch (error) {
      console.error('Error listing objects:', error);
      throw new InternalServerErrorException('Failed to list objects from S3');
    }
  }

  async copyObject(objectKey: string, copyObjectKey: string): Promise<any> {
    const copyParams = {
      Bucket: this.bucket,
      CopySource: `${this.bucket}/${objectKey}`,
      Key: copyObjectKey,
    };

    try {
      const res = await this.s3.copyObject(copyParams).promise();
      return res;
    } catch (error) {
      console.error('Error copying object:', error);
      throw new InternalServerErrorException('Failed to copy object in S3');
    }
  }

  async deleteObject(objectKey: string): Promise<any> {
    const deleteParams = {
      Bucket: this.bucket,
      Key: objectKey,
    };

    try {
      const res = await this.s3.deleteObject(deleteParams).promise();
      return res;
    } catch (error) {
      console.error('Error deleting object:', error);
      throw new InternalServerErrorException('Failed to delete object from S3');
    }
  }

  async deleteBucket(): Promise<any> {
    const deleteBucketParams = {
      Bucket: this.bucket,
    };

    try {
      const res = await this.s3.deleteBucket(deleteBucketParams).promise();
      return res;
    } catch (error) {
      console.error('Error deleting bucket:', error);
      throw new InternalServerErrorException('Failed to delete bucket from S3');
    }
  }
}
