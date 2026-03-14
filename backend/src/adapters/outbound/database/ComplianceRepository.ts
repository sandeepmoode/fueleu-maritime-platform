import { IComplianceRepository } from '../../../core/ports/IComplianceRepository';
import { ShipCompliance } from '../../../core/domain/Compliance';
import { prisma } from '../../../infrastructure/db/prismaClient';

export class ComplianceRepository implements IComplianceRepository {
  
  async saveCompliance(shipId: string, year: number, cbValue: number): Promise<ShipCompliance> {
    const record = await prisma.shipCompliance.upsert({
      where: {
        ship_id_year: { ship_id: shipId, year: year }
      },
      update: { cb_gco2eq: cbValue },
      create: { ship_id: shipId, year: year, cb_gco2eq: cbValue }
    });

    return new ShipCompliance(record.ship_id, record.year, record.cb_gco2eq);
  }

  async getCompliance(shipId: string, year: number): Promise<ShipCompliance | null> {
    const record = await prisma.shipCompliance.findUnique({
      where: {
        ship_id_year: { ship_id: shipId, year: year }
      }
    });

    if (!record) return null;
    return new ShipCompliance(record.ship_id, record.year, record.cb_gco2eq);
  }
}