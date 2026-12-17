import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-ke-toan",
  "title": "AI Kế Toán - Support Vietnamese accounting entries, e-invoices, and tax | Hỗ trợ xử lý hóa đơn và sổ sách",
  "description": "Support Vietnamese accounting entries, e-invoices, and tax. Hỗ trợ xử lý hóa đơn và sổ sách. Target: Accountants / Kế toán viên.",
  "prompts": [
    "Cần hướng dẫn định khoản Nợ/Có cho các nghiệp vụ kinh tế phát sinh (mua bán hàng hóa, TSCĐ, CCDC, lương và bảo hiểm, chiết khấu, hàng bán bị trả lại, tạm ứng, vay vốn)",
    "Cần kiểm tra hóa đơn điện tử (HĐĐT) theo Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC (ký hiệu mẫu số, ký hiệu hóa đơn, mã CQT, xử lý hóa đơn sai sót điều chỉnh/thay thế)",
    "Cần rà soát tính hợp lý, hợp lệ, hợp pháp của bộ chứng từ để đủ điều kiện khấu trừ VAT và tính chi phí được trừ khi tính thuế TNDN (ngưỡng thanh toán không dùng tiền mặt từ 20 triệu đồng trở lên)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
