
import { IPoolRepository } from '../../../core/ports/IPoolRepository';
import { prisma } from '../../../infrastructure/db/prismaClient';

export class PoolRepository implements IPoolRepository {
  async createPool(year: number, members: { shipId: string, cbBefore: number, cbAfter: number }[]): Promise<void> {
    await prisma.$transaction(async (tx) => {
      const pool = await tx.pool.create({ data: { year: year } });
      const memberData = members.map(m => ({
        pool_id: pool.id,
        ship_id: m.shipId,
        cb_before: m.cbBefore,
        cb_after: m.cbAfter
      }));
      await tx.poolMember.createMany({ data: memberData });
    });
  }
}