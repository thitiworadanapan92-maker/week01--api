// นำเข้า Decorator @Module จาก NestJS เพื่อใช้ประกาศโมดูล
import { Module } from '@nestjs/common';

// นำเข้า Service และ Controller ที่อยู่ในฟีเจอร์การจัดส่งสินค้า (shipping)
import { ShippingService } from './shipping.service.js';
import { ShippingController } from './shipping.controller.js';

// @Module() ใช้จัดกลุ่มส่วนประกอบของฟีเจอร์นี้เข้าด้วยกัน เพื่อให้ NestJS รู้จักและจัดการ Dependency Injection
@Module({
  // รายชื่อ Controller ในโมดูลนี้ (ทำหน้าที่รับ HTTP Request และส่งต่อให้ Service)
  controllers: [ShippingController],

  // รายชื่อ Provider / Service ในโมดูลนี้ (ทำหน้าที่เก็บ Business Logic และให้ Controller เรียกใช้ผ่าน DI)
  providers: [ShippingService],
})
// ส่งออกคลาส ShippingModule เพื่อนำไป import ต่อใน AppModule หรือโมดูลอื่นที่ต้องการใช้งาน
export class ShippingModule {}
