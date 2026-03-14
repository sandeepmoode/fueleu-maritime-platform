import { IBankingRepository } from '../../../core/ports/IBankingRepository';
import { prisma } from '../../../infrastructure/db/prismaClient';

export class BankingRepository implements IBankingRepository {
  
  async bankSurplus(shipId: string, year: number, amount: number): Promise<void> {
    await prisma.bankEntry.create({
      data: { ship_id: shipId, year: year, amount_gco2eq: amount }
    });
  }

  async applyBanked(shipId: string, year: number, amount: number): Promise<void> {
    // We store applied bank as a negative entry to deduct from their total available pool
    await prisma.bankEntry.create({
      data: { ship_id: shipId, year: year, amount_gco2eq: -amount }
    });
  }

  async getTotalBanked(shipId: string): Promise<number> {
    const entries = await prisma.bankEntry.findMany({
      where: { ship_id: shipId }
    });
    
    // Sum up all positive (banked) and negative (applied) entries
    return entries.reduce((total, entry) => total + entry.amount_gco2eq, 0);
  }
}