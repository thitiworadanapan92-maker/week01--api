// นำเข้า Decorator @Injectable จาก NestJS เพื่อใช้ระบุว่าคลาสนี้สามารถถูก Inject (ฉีด) ไปใช้งานในคลาสอื่นได้
import { Injectable } from '@nestjs/common';

// กำหนด Type ของโซนจัดส่งที่รองรับ เพื่อป้องกันการส่งชื่อโซนที่ผิดพลาด
export type ShippingZone = 'bangkok' | 'north' | 'south'  | 'mars';

// @Injectable() บอกให้ระบบ Dependency Injection ของ NestJS รู้จักและจัดการคลาสนี้
@Injectable()
export class ShippingService {
  // กำหนดค่าธรรมเนียมเพิ่มเติมตามโซนจัดส่ง (Record<คีย์ที่เป็นโซน, ค่าที่เป็นตัวเลข>)
  private readonly zoneFeeMap: Record<ShippingZone, number> = {
    bangkok: 0, // กรุงเทพฯ ไม่บวกค่าโซนเพิ่ม
    north: 10,  // ภาคเหนือ บวกเพิ่ม 10 บาท
    south: 25,
    mars: 2000000,  // ภาคใต้ บวกเพิ่ม 25 บาท
  };

  // เมธอดหลักสำหรับคำนวณค่าจัดส่ง รับค่าน้ำหนัก (weight) และโซน (zone)
  calculate(weight: number, zone: ShippingZone) {
    // คำนวณน้ำหนักส่วนเกินจาก 1 กก. แรก (หากเกิน 1 กก. ให้ปัดเศษทศนิยมขึ้นด้วย Math.ceil เช่น 1.2 กก. -> ส่วนเกิน 0.2 -> ปัดเป็น 1 กก.)
    const extraKg = weight > 1 ? Math.ceil(weight - 1) : 0;

    // คำนวณค่าส่งพื้นฐาน: เริ่มต้น 50 บาท (สำหรับ 1 กก. แรก) + กิโลกรัมส่วนเกิน กก. ละ 18 บาท
    const baseFee = 50 + extraKg * 18;

    // ดึงค่าธรรมเนียมตามโซนที่ส่งเข้ามาจากตาราง zoneFeeMap
    const zoneFee = this.zoneFeeMap[zone];

    // รวมยอดค่าส่งสุทธิทั้งหมด (ค่าส่งพื้นฐาน + ค่าธรรมเนียมโซน)
    const total = baseFee + zoneFee;

    // คืนค่าผลลัพธ์กลับไปเป็น Object เพื่อส่งต่อให้ Controller ตอบกลับไปยังผู้ใช้งาน
    return {
      weight,  // น้ำหนักสินค้า
      zone,    // โซนจัดส่ง
      baseFee, // ค่าจัดส่งตามน้ำหนัก
      zoneFee, // ค่าธรรมเนียมตามโซน
      total,   // ยอดรวมค่าจัดส่งทั้งหมด
    };
  }
}