import { Injectable } from '@nestjs/common';

export type BookType = 'general' | 'reserve' | 'reference';

@Injectable()
export class FineService {
  private readonly rateMap: Record<BookType, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  private readonly maxFine = 500;

  calculate(days: number, type: BookType) {
    const chargeableDays = days > 3 ? days - 3 : 0;
    const rate = this.rateMap[type];
    const total = Math.min(chargeableDays * rate, this.maxFine);

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}