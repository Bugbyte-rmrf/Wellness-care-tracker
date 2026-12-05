import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateResourceDto } from './dto/create-resource.dto.js';
import { UpdateResourceDto } from './dto/update-resource.dto.js';
import { ResourceQueryDto } from './dto/resource-query.dto.js';
import { Prisma, ResourceCategory } from '../generated/prisma/client.js';

@Injectable()
export class ResourcesService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: ResourceQueryDto, page = 1, limit = 10) {
    const where: Prisma.ResourceWhereInput = {};

    if (query.category) {
      where.category = query.category;
    }

    if (query.search) {
      where.OR = [
        {
          title: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
      ];
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.resource.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.resource.count({ where }),
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    return this.prisma.resource.findUniqueOrThrow({
      where: { id },
    });
  }

  async create(data: CreateResourceDto) {
    return this.prisma.resource.create({
      data: {
        title: data.title,
        description: data.description,
        category: data.category as ResourceCategory,
        content: data.content,
      },
    });
  }

  async update(id: string, data: UpdateResourceDto) {
    return this.prisma.resource.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.resource.delete({
      where: { id },
    });
  }
}

