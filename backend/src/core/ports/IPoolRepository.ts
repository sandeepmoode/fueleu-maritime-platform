export interface IPoolRepository {
  createPool(year: number, members: { shipId: string, cbBefore: number, cbAfter: number }[]): Promise<void>;
}