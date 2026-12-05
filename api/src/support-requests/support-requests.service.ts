import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSupportRequestDto } from './dto/create-support-request.dto.js';
import { SupportStatus } from '../generated/prisma/client.js';

@Injectable()
export class SupportRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a support request for the logged-in user
  async create(userId: string, data: CreateSupportRequestDto) {
    return this.prisma.supportRequest.create({
      data: {
        subject: data.subject,
        message: data.message,
        userId,
      },
    });
  }

  // List requests belonging to a user
  async findMyRequests(userId: string) {
    return this.prisma.supportRequest.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Administrators can view all support requests
  async findAll() {
    return this.prisma.supportRequest.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // Find one request belonging to the logged-in user
  async findOne(userId: string, id: string) {
    const request = await this.prisma.supportRequest.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!request) {
      throw new NotFoundException('Support request not found');
    }

    return request;
  }

  // Administrators can update request status
  async updateStatus(id: string, status: SupportStatus) {
    const request = await this.prisma.supportRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Support request not found');
    }

    return this.prisma.supportRequest.update({
      where: { id },
      data: { status },
    });
  }
}
