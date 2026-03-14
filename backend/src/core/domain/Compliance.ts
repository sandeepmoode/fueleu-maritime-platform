export const TARGET_INTENSITY_2025 = 89.3368;
export const ENERGY_CONVERSION_FACTOR = 41000; // MJ/t

export class ShipCompliance {
  constructor(
    public shipId: string,
    public year: number,
    public cbGco2eq: number
  ) {}
}