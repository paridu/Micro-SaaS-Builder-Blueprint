import { PhaseData } from './types';
import { Target, PenTool, Hammer, Rocket, BarChart3 } from 'lucide-react';

export const PHASES: PhaseData[] = [
  {
    id: 'phase1',
    title: 'Phase 1: หาปัญหาที่เจ็บจริง',
    subtitle: 'Pain Point Validation',
    icon: Target,
    content: "อย่าเริ่มที่ไอเดีย ให้เริ่มที่ปัญหา หาคนบ่นใน Pantip, Reddit หรือ Facebook Group ปัญหาที่ดีคือต้องทำซ้ำๆ และเสียเงิน/เวลาเยอะ",
    checklist: [
      { id: 'p1-1', text: 'ส่องชุมชนออนไลน์ (Pantip, Groups) หาคำบ่น', description: 'มองหา keywords: "เบื่อ", "แพง", "ทำยังไงดี"' },
      { id: 'p1-2', text: 'เลือกตลาดเฉพาะทาง (Vertical Niche)', description: 'อย่าแข่งกับยักษ์ใหญ่ ให้เจาะจง เช่น "บัญชีสำหรับร้านหมูกระทะ"' },
      { id: 'p1-3', text: 'สัมภาษณ์กลุ่มเป้าหมาย 5-10 คน', description: 'ถามวิธีแก้ปัญหาปัจจุบัน และความยินดีที่จะจ่าย' },
      { id: 'p1-4', text: 'สร้าง Landing Page ทดสอบ', description: 'ใช้ Carrd, Webflow หรือ Toh-Framework สร้างหน้า Coming Soon' },
      { id: 'p1-5', text: 'เก็บ Email ได้ 50-100 คน', description: 'ตัวชี้วัดว่าไอเดียนี้ไปต่อได้' },
    ]
  },
  {
    id: 'phase2',
    title: 'Phase 2: วางแผนให้ชัด',
    subtitle: 'Scope & Pricing',
    icon: PenTool,
    content: "Feature Creep คือฆาตกร กำหนด MLP (Minimum Lovable Product) ไม่ใช่แค่ MVP ใช้หลัก MoSCoW ในการตัดฟีเจอร์",
    checklist: [
      { id: 'p2-1', text: 'กำหนด MLP (Minimum Lovable Product)', description: 'ทำน้อยที่สุด แต่ลูกค้าต้อง "รัก" และว้าว' },
      { id: 'p2-2', text: 'ใช้ MoSCoW Prioritization', description: 'แยกฟีเจอร์เป็น Must, Should, Could, Won\'t' },
      { id: 'p2-3', text: 'คัดเลือก Must-have เพียง 1-3 อย่าง', description: 'สำหรับการเปิดตัวเวอร์ชั่นแรก' },
      { id: 'p2-4', text: 'ออกแบบ Pricing Strategy', description: 'ตั้งราคาสูงไว้ก่อน และใช้ Tiered Pricing (3 ระดับ)' },
    ]
  },
  {
    id: 'phase3',
    title: 'Phase 3: ลงมือสร้าง',
    subtitle: 'Build Smart',
    icon: Hammer,
    content: "เข้าถ้ำ! เลือก Tech Stack ที่เน้นความเร็ว ไม่ต้องเขียนโค้ดเองทั้งหมด ใช้ AI หรือ Framework สำเร็จรูป และต้องรับเงินได้ตั้งแต่วันแรก",
    checklist: [
      { id: 'p3-1', text: 'เลือก Tech Stack เพื่อความเร็ว', description: 'Lovable, Supabase, หรือ Toh-Framework' },
      { id: 'p3-2', text: 'เชื่อมต่อระบบรับเงิน (Stripe/Lemon Squeezy)', description: 'ไม่มีช่องรับเงิน = การกุศล ไม่ใช่ธุรกิจ' },
      { id: 'p3-3', text: 'Test: User ลงทะเบียนได้', description: 'ระบบ Auth พื้นฐานต้องผ่าน' },
      { id: 'p3-4', text: 'Test: Feature หลักใช้งานได้', description: 'Core value ใช้งานได้จริง' },
      { id: 'p3-5', text: 'Test: User จ่ายเงินได้', description: 'สำคัญที่สุด!' },
    ]
  },
  {
    id: 'phase4',
    title: 'Phase 4: เปิดตัวและหาลูกค้า',
    subtitle: 'Launch Strategy',
    icon: Rocket,
    content: "ขายเองก่อน (Founder-Led Sales) อย่าเพิ่งยิง Ads มั่วซั่ว สร้าง Social Proof และ Testimonial คือทองคำ",
    checklist: [
      { id: 'p4-1', text: 'ทำ Founder-Led Sales', description: 'ทักแชท/อีเมลหาลูกค้า 1:1' },
      { id: 'p4-2', text: 'จัด Pilot Program (10-20 คนแรก)', description: 'แลกส่วนลดกับ Feedback และ Testimonial' },
      { id: 'p4-3', text: 'เปิดตัวบน Product Hunt', description: 'ถ้าทำ Global ให้เปิดตัวเวลา 12:01 AM PST' },
      { id: 'p4-4', text: 'เก็บ Testimonial/Case Study', description: 'เอาไว้ใช้ปิดการขายคนต่อไป' },
      { id: 'p4-5', text: 'ยิง Ads (Search Intent)', description: 'Google Ads คำที่คนกำลังหาวิธีแก้ปัญหา' },
    ]
  },
  {
    id: 'phase5',
    title: 'Phase 5: วัดผลและโตต่อ',
    subtitle: 'Metrics & Scale',
    icon: BarChart3,
    content: "ดูตัวเลขทุกวัน ฟังลูกค้ามากกว่าฟังตัวเอง และเน้น Expansion Revenue จากลูกค้าเดิม",
    checklist: [
      { id: 'p5-1', text: 'Track MRR (รายได้ประจำ)', description: 'ตัวเลขชีพจรของ SaaS' },
      { id: 'p5-2', text: 'Check Churn Rate (<5%)', description: 'ถ้ารูรั่วเยอะ เติมน้ำไปก็ไม่เต็ม' },
      { id: 'p5-3', text: 'Check LTV:CAC (>3:1)', description: 'ความคุ้มค่าในการหาลูกค้าใหม่' },
      { id: 'p5-4', text: 'ติดตั้ง Hotjar/Analytics', description: 'ดูพฤติกรรมการใช้งานจริง' },
      { id: 'p5-5', text: 'วางแผน Expansion Revenue', description: 'Upsell/Cross-sell ลูกค้าเดิม' },
    ]
  },
];