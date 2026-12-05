import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCarePlanDto } from './dto/create-care-plan.dto.js';

@Injectable()
export class CarePlansService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a care plan for the logged-in user
  async create(userId: string, data: CreateCarePlanDto) {
    return this.prisma.carePlan.create({
      data: {
        title: data.title,
        description: data.description,
        startDate: data.startDate
          ? new Date(data.startDate)
          : new Date(),
        endDate: data.endDate
          ? new Date(data.endDate)
          : undefined,
        userId,
      },
    });
  }

  // Return only care plans belonging to this user
  async findAll(userId: string) {
    return this.prisma.carePlan.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Find one care plan, checking ownership
  async findOne(userId: string, id: string) {
    const carePlan = await this.prisma.carePlan.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!carePlan) {
      throw new NotFoundException(
        'Care plan not found',
      );
    }

    return carePlan;
  }

  // Update a care plan owned by this user
  async update(
    userId: string,
    id: string,
    data: Partial<CreateCarePlanDto>,
  ) {
    await this.findOne(userId, id);

    return this.prisma.carePlan.update({
      where: {
        id,
      },
      data: {
        title: data.title,
        description: data.description,
        startDate: data.startDate
          ? new Date(data.startDate)
          : undefined,
        endDate: data.endDate
          ? new Date(data.endDate)
          : undefined,
      },
    });
  }

  // Delete a care plan owned by this user
  async remove(userId: string, id: string) {
    await this.findOne(userId, id);

    return this.prisma.carePlan.delete({
      where: {
        id,
      },
    });
  }
}
