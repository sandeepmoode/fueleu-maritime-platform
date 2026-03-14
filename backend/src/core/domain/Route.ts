export class Route {
  constructor(
    public id: number | null,
    public routeId: string,
    public vesselType: string,
    public fuelType: string,
    public year: number,
    public ghgIntensity: number,
    public fuelConsumption: number,
    public distance: number,
    public totalEmissions: number,
    public isBaseline: boolean
  ) {}
}