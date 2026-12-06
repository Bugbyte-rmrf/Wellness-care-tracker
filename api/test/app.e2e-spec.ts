import { randomUUID } from 'node:crypto';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import * as bcrypt from 'bcryptjs';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

type Row = Record<string, any>;

describe('Wellness API (e2e)', () => {
  let app: INestApplication;
  let userToken: string;
  let adminToken: string;
  const users = new Map<string, Row>();
  const resources = new Map<string, Row>();
  const carePlans = new Map<string, Row>();
  const supportRequests = new Map<string, Row>();
  const bookings = new Map<string, Row>();

  const prisma = {
    user: {
      findUnique: vi.fn(async ({ where }: Row) => {
        return [...users.values()].find((user) =>
          where.id ? user.id === where.id : user.email === where.email,
        ) ?? null;
      }),
      create: vi.fn(async ({ data }: Row) => {
        const user = {
          id: randomUUID(),
          role: 'USER',
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
        };
        users.set(user.id, user);
        return user;
      }),
    },
    resource: {
      findMany: vi.fn(async ({ where, skip = 0, take = 50 }: Row = {}) => {
        let rows = [...resources.values()];
        if (where?.category) rows = rows.filter((row) => row.category === where.category);
        if (where?.OR) {
          rows = rows.filter((row) => where.OR.some((condition: Row) =>
            row.title.toLowerCase().includes(condition.title?.contains?.toLowerCase() ?? '\0') ||
            row.description.toLowerCase().includes(condition.description?.contains?.toLowerCase() ?? '\0'),
          ));
        }
        return rows.slice(skip, skip + take);
      }),
      count: vi.fn(async () => resources.size),
      findUniqueOrThrow: vi.fn(async ({ where }: Row) => {
        const row = resources.get(where.id);
        if (!row) throw new Error('Resource not found');
        return row;
      }),
      create: vi.fn(async ({ data }: Row) => {
        const now = new Date();
        const row = { id: randomUUID(), createdAt: now, updatedAt: now, ...data };
        resources.set(row.id, row);
        return row;
      }),
      update: vi.fn(async ({ where, data }: Row) => {
        const row = { ...resources.get(where.id), ...data, updatedAt: new Date() };
        resources.set(row.id, row);
        return row;
      }),
      delete: vi.fn(async ({ where }: Row) => {
        const row = resources.get(where.id);
        resources.delete(where.id);
        return row;
      }),
    },
    carePlan: {
      create: vi.fn(async ({ data }: Row) => {
        const now = new Date();
        const row = { id: randomUUID(), createdAt: now, updatedAt: now, isActive: true, ...data };
        carePlans.set(row.id, row);
        return row;
      }),
      findMany: vi.fn(async ({ where }: Row) => [...carePlans.values()].filter((row) => row.userId === where.userId)),
      findFirst: vi.fn(async ({ where }: Row) => {
        const row = carePlans.get(where.id);
        return row?.userId === where.userId ? row : null;
      }),
      update: vi.fn(async ({ where, data }: Row) => {
        const row = { ...carePlans.get(where.id), ...data, updatedAt: new Date() };
        carePlans.set(row.id, row);
        return row;
      }),
      delete: vi.fn(async ({ where }: Row) => {
        const row = carePlans.get(where.id);
        carePlans.delete(where.id);
        return row;
      }),
    },
    supportRequest: {
      create: vi.fn(async ({ data }: Row) => {
        const now = new Date();
        const row = { id: randomUUID(), status: 'OPEN', createdAt: now, updatedAt: now, ...data };
        supportRequests.set(row.id, row);
        return row;
      }),
      findMany: vi.fn(async ({ where, include }: Row = {}) => [...supportRequests.values()]
        .filter((row) => !where?.userId || row.userId === where.userId)
        .map((row) => include?.user ? { ...row, user: users.get(row.userId) } : row)),
      findFirst: vi.fn(async ({ where }: Row) => {
        const row = supportRequests.get(where.id);
        return row?.userId === where.userId ? row : null;
      }),
      findUnique: vi.fn(async ({ where }: Row) => supportRequests.get(where.id) ?? null),
      update: vi.fn(async ({ where, data }: Row) => {
        const row = { ...supportRequests.get(where.id), ...data, updatedAt: new Date() };
        supportRequests.set(row.id, row);
        return row;
      }),
    },
    booking: {
      findFirst: vi.fn(async ({ where }: Row) => [...bookings.values()].find((row) =>
        row.userId === where.userId &&
        row.sessionDate.getTime() === where.sessionDate.getTime() &&
        row.status !== where.status?.not,
      ) ?? null),
      create: vi.fn(async ({ data }: Row) => {
        const now = new Date();
        const row = { id: randomUUID(), status: 'PENDING', createdAt: now, updatedAt: now, ...data };
        bookings.set(row.id, row);
        return row;
      }),
      findMany: vi.fn(async ({ where, include }: Row = {}) => [...bookings.values()]
        .filter((row) => !where?.userId || row.userId === where.userId)
        .map((row) => include?.user ? { ...row, user: users.get(row.userId) } : row)),
      findFirstById: vi.fn(async ({ where }: Row) => bookings.get(where.id) ?? null),
      findUnique: vi.fn(async ({ where }: Row) => bookings.get(where.id) ?? null),
      update: vi.fn(async ({ where, data }: Row) => {
        const row = { ...bookings.get(where.id), ...data, updatedAt: new Date() };
        bookings.set(row.id, row);
        return row;
      }),
    },
    $transaction: vi.fn(async (queries: Promise<unknown>[]) => Promise.all(queries)),
  };

  beforeAll(async () => {
    process.env.JWT_SECRET = 'isolated-e2e-jwt-secret';
    const userPasswordHash = await bcrypt.hash('user-password', 4);
    const adminPasswordHash = await bcrypt.hash('admin-password', 4);
    users.set('e2e-user', {
      id: 'e2e-user', name: 'E2E User', email: 'user@e2e.test',
      passwordHash: userPasswordHash, role: 'USER',
    });
    users.set('e2e-admin', {
      id: 'e2e-admin', name: 'E2E Admin', email: 'admin@e2e.test',
      passwordHash: adminPasswordHash, role: 'ADMIN',
    });
    const seed = {
      id: 'e2e-resource',
      title: 'E2E wellness resource',
      description: 'Public resource for endpoint tests',
      category: 'MENTAL',
      content: 'Full e2e test resource content',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    resources.set(seed.id, seed);

    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
    await app.init();

    const userLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'user@e2e.test', password: 'user-password' })
      .expect(201);
    const adminLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@e2e.test', password: 'admin-password' })
      .expect(201);
    userToken = userLogin.body.accessToken;
    adminToken = adminLogin.body.accessToken;
  });

  afterAll(async () => {
    await app?.close();
    delete process.env.JWT_SECRET;
  });

  it('serves the public resource catalog and resource details', async () => {
    const list = await request(app.getHttpServer()).get('/resources').expect(200);
    expect(list.body.data).toHaveLength(1);
    expect(list.body.data[0].title).toBe('E2E wellness resource');

    return request(app.getHttpServer())
      .get('/resources/e2e-resource')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toMatchObject({
          title: 'E2E wellness resource',
          description: 'Public resource for endpoint tests',
          category: 'MENTAL',
          content: 'Full e2e test resource content',
        });
      });
  });

  it('allows admins to create, edit, and delete resources', async () => {
    const created = await request(app.getHttpServer())
      .post('/resources')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Temporary e2e resource', description: 'test', category: 'MENTAL', content: 'body' })
      .expect(201);

    await request(app.getHttpServer())
      .patch(`/resources/${created.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Updated e2e resource' })
      .expect(200)
      .expect(({ body }) => expect(body.title).toBe('Updated e2e resource'));

    await request(app.getHttpServer())
      .delete(`/resources/${created.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });

  it('denies ordinary users access to admin-only booking endpoints', async () => {
    await request(app.getHttpServer())
      .get('/bookings/admin/all')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    await request(app.getHttpServer())
      .get('/bookings/admin/all')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });

  it('supports user care-plan CRUD with ownership checks', async () => {
    const created = await request(app.getHttpServer())
      .post('/care-plans')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ title: 'E2E daily routine', description: 'temporary', startDate: '2027-01-10' })
      .expect(201);

    await request(app.getHttpServer())
      .get('/care-plans')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200)
      .expect(({ body }) => expect(body.some((row: Row) => row.id === created.body.id)).toBe(true));

    await request(app.getHttpServer())
      .patch(`/care-plans/${created.body.id}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ title: 'Updated e2e routine' })
      .expect(200)
      .expect(({ body }) => expect(body.title).toBe('Updated e2e routine'));

    await request(app.getHttpServer())
      .get(`/care-plans/${created.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(404);

    await request(app.getHttpServer())
      .delete(`/care-plans/${created.body.id}`)
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);
  });

  it('creates support requests and lets admins update their status', async () => {
    const created = await request(app.getHttpServer())
      .post('/support-requests')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ subject: 'E2E help request', message: 'Please help with a test.' })
      .expect(201);
    expect(created.body.status).toBe('OPEN');

    await request(app.getHttpServer())
      .get('/support-requests/my')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200)
      .expect(({ body }) => expect(body.some((row: Row) => row.id === created.body.id)).toBe(true));

    await request(app.getHttpServer())
      .patch(`/support-requests/${created.body.id}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'IN_PROGRESS' })
      .expect(200)
      .expect(({ body }) => expect(body.status).toBe('IN_PROGRESS'));
  });

  it('rejects duplicate active bookings and permits admin confirmation', async () => {
    const sessionDate = '2027-04-15T13:00:00.000Z';
    const created = await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ sessionDate, notes: 'e2e booking' })
      .expect(201);
    expect(created.body.status).toBe('PENDING');

    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ sessionDate })
      .expect(409);

    await request(app.getHttpServer())
      .patch(`/bookings/${created.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'CONFIRMED' })
      .expect(200)
      .expect(({ body }) => expect(body.status).toBe('CONFIRMED'));
  });
});
