import { Injectable } from '@nestjs/common';

export type ElectricityType = 'residential' | 'business';

@Injectable()
export class ElectricityService {
  private readonly serviceChargeMap: Record<ElectricityType, number> = {
    residential: 40,
    business: 90,
  };

  calculate(units: number, type: ElectricityType) {
    const firstTierUnits = Math.min(units, 150);
    const excessUnits = Math.max(units - 150, 0);
    const energyCharge = firstTierUnits * 3 + excessUnits * 4;
    const serviceCharge = this.serviceChargeMap[type];
    const total = energyCharge + serviceCharge;

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}