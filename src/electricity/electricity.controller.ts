import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ElectricityService, ElectricityType } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  private readonly validTypes: ElectricityType[] = ['residential', 'business'];

  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(
    @Query('units') units?: string,
    @Query('type') type?: string,
  ) {
    if (units === undefined || units.trim() === '') {
      throw new BadRequestException("Query parameter 'units' is required");
    }

    const numUnits = Number(units);
    if (!Number.isInteger(numUnits) || numUnits < 0) {
      throw new BadRequestException(
        "'units' must be an integer greater than or equal to 0",
      );
    }

    if (!type || !this.validTypes.includes(type as ElectricityType)) {
      throw new BadRequestException(
        "'type' must be one of: residential, business",
      );
    }

    return this.electricityService.calculate(numUnits, type as ElectricityType);
  }
}