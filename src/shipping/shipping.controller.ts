// นำเข้า Decorator และ Exception ที่จำเป็นจาก NestJS สำหรับจัดการ HTTP Request และการแจ้งข้อผิดพลาด (HTTP 400)
import { BadRequestException, Controller, Get, Query } from '@nestjs/common';

// นำเข้า Service สำหรับคำนวณค่าจัดส่ง และ Type ของโซนจัดส่ง
import { ShippingService, ShippingZone } from './shipping.service.js';

// กำหนด Base Path ของ Controller นี้เป็น '/shipping'
@Controller('shipping')
export class ShippingController {
  // รายการโซนจัดส่งที่อนุญาตให้ใช้งานได้
  private readonly validZones: ShippingZone[] = ['bangkok', 'north', 'south' , 'mars'];

  // ใช้ Dependency Injection เพื่อรับ instance ของ ShippingService เข้ามาใช้งานภายในคลาส
  constructor(private readonly shippingService: ShippingService) {}

  // กำหนด Route แบบ HTTP GET ที่ '/shipping'
  @Get()
  getShipping(
    // ดึง Query Parameter ชื่อ 'weight' จาก URL (เช่น ?weight=2.5)
    @Query('weight') weight?: string,
    // ดึง Query Parameter ชื่อ 'zone' จาก URL (เช่น ?zone=bangkok)
    @Query('zone') zone?: string,
  ) {
    // ตรวจสอบว่ามีการส่งค่า weight มาหรือไม่ และไม่ใช่ค่าว่างเปล่า
    if (weight === undefined || weight.trim() === '') {
      throw new BadRequestException("Query parameter 'weight' is required");
    }

    // แปลงค่า weight จาก string ให้เป็น number
    const numWeight = Number(weight);

    // ตรวจสอบว่าแปลงเป็นตัวเลขสำเร็จหรือไม่ เป็นค่าจำกัด (ไม่ใช่ Infinity) และต้องมากกว่า 0
    if (Number.isNaN(numWeight) || !Number.isFinite(numWeight) || numWeight <= 0) {
      throw new BadRequestException("'weight' must be a number greater than 0");
    }

    // ตรวจสอบว่ามีการส่งค่า zone มาหรือไม่ และต้องเป็นหนึ่งในโซนที่กำหนดไว้ใน validZones
    if (!zone || !this.validZones.includes(zone as ShippingZone)) {
      throw new BadRequestException(
        "'zone' must be one of: bangkok, north, south",
      );
    }

    // เมื่อข้อมูลผ่านการตรวจสอบทั้งหมดแล้ว ให้ส่งต่อไปคำนวณที่ ShippingService และคืนผลลัพธ์กลับไป
    return this.shippingService.calculate(numWeight, zone as ShippingZone);
  }
}