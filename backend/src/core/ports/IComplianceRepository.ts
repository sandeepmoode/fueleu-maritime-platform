import { ShipCompliance } from '../domain/Compliance';

export interface IComplianceRepository {
  saveCompliance(shipId: string, year: number, cbValue: number): Promise<ShipCompliance>;
  getCompliance(shipId: string, year: number): Promise<ShipCompliance | null>;
}