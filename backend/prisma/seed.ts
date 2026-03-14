import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const routes = [
    { route_id: 'R001', vessel_type: 'Container', fuel_type: 'HFO', year: 2024, ghg_intensity: 91.05, fuel_consumption: 5000, distance: 12000, total_emissions: 4500, is_baseline: true },
    { route_id: 'R002', vessel_type: 'BulkCarrier', fuel_type: 'LNG', year: 2024, ghg_intensity: 88.04, fuel_consumption: 4800, distance: 11500, total_emissions: 4200, is_baseline: false },
    { route_id: 'R003', vessel_type: 'Tanker', fuel_type: 'MGO', year: 2024, ghg_intensity: 93.55, fuel_consumption: 5100, distance: 12500, total_emissions: 4700, is_baseline: false },
    { route_id: 'R004', vessel_type: 'RoRo', fuel_type: 'HFO', year: 2025, ghg_intensity: 89.24, fuel_consumption: 4900, distance: 11800, total_emissions: 4300, is_baseline: false },
    { route_id: 'R005', vessel_type: 'Container', fuel_type: 'LNG', year: 2025, ghg_intensity: 90.54, fuel_consumption: 4950, distance: 11900, total_emissions: 4400, is_baseline: false },
  ];

  for (const r of routes) {
    await prisma.route.upsert({
      where: { route_id: r.route_id },
      update: {},
      create: r,
    });
  }
  console.log('Database seeded successfully with 5 initial routes!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });