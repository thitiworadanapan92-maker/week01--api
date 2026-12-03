import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { BookType, FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  private readonly validTypes: BookType[] = ['general', 'reserve', 'reference'];

  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(
    @Query('days') days?: string,
    @Query('type') type?: string,
  ) {
    if (days === undefined || days.trim() === '') {
      throw new BadRequestException("Query parameter 'days' is required");
    }

    const numDays = Number(days);
    if (!Number.isInteger(numDays) || numDays < 0) {
      throw new BadRequestException(
        "'days' must be an integer greater than or equal to 0",
      );
    }

    if (!type || !this.validTypes.includes(type as BookType)) {
      throw new BadRequestException(
        "'type' must be one of: general, reserve, reference",
      );
    }

    return this.fineService.calculate(numDays, type as BookType);
  }
}