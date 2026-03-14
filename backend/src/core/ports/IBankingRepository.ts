export interface IBankingRepository {
  bankSurplus(shipId: string, year: number, amount: number): Promise<void>;
  applyBanked(shipId: string, year: number, amount: number): Promise<void>;
  getTotalBanked(shipId: string): Promise<number>;
}