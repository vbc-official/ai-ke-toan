#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
