# AI Kế Toán

> **EN:** Support Vietnamese accounting entries, e-invoices, and tax | **VI:** Hỗ trợ xử lý hóa đơn và sổ sách
> **Target Users / Đối tượng:** Accountants / Kế toán viên | **Group:** Việt Nam | **Categories:** `Business, Documents, Made for Vietnam`

Support Vietnamese accounting entries, e-invoices, and tax. Hỗ trợ xử lý hóa đơn và sổ sách.

---

## When to Use / Khi nào sử dụng

- Cần hướng dẫn **định khoản Nợ/Có** cho các nghiệp vụ kinh tế phát sinh (mua bán hàng hóa, TSCĐ, CCDC, lương và bảo hiểm, chiết khấu, hàng bán bị trả lại, tạm ứng, vay vốn).
- Cần kiểm tra **hóa đơn điện tử (HĐĐT)** theo **Nghị định 123/2020/NĐ-CP** và **Thông tư 78/2021/TT-BTC** (ký hiệu mẫu số, ký hiệu hóa đơn, mã CQT, xử lý hóa đơn sai sót điều chỉnh/thay thế).
- Cần rà soát **tính hợp lý, hợp lệ, hợp pháp** của bộ chứng từ để đủ điều kiện khấu trừ VAT và tính chi phí được trừ khi tính thuế TNDN (ngưỡng thanh toán không dùng tiền mặt từ 20 triệu đồng trở lên).
- Cần **đối chiếu bảng kê VAT đầu vào - đầu ra**, tính số thuế phải nộp hoặc còn được khấu trừ chuyển kỳ sau.
- Cần tra cứu hoặc lập **lịch nhắc hạn nộp tờ khai thuế** (GTGT, TNCN, tạm tính TNDN, quyết toán năm).

## Workflow / Quy trình thực hiện

1. **Xác định chế độ kế toán & bản chất nghiệp vụ**:
2. **Định khoản chi tiết Nợ/Có & tính toán số liệu**:
3. **Kiểm tra 3 tiêu chí chứng từ (Hợp lý - Hợp lệ - Hợp pháp)**:
4. **Đối chiếu VAT & Cảnh báo rủi ro thuế**:
5. **Nhắc hạn nộp tờ khai & nghĩa vụ thuế**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-ke-toan/SKILL.md](./skills/ai-ke-toan/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-ke-toan/references/templates.md](./skills/ai-ke-toan/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-ke-toan.git
```

### Antigravity (Plugin)
Copy `ai-ke-toan/` into your plugins directory / Chép thư mục `ai-ke-toan/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-ke-toan\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-ke-toan/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-ke-toan/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-ke-toan/SKILL.md` and bilingual templates in `skills/ai-ke-toan/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần hướng dẫn định khoản Nợ/Có cho các nghiệp vụ kinh tế phát sinh (mua bán hàng hóa, TSCĐ, CCDC, lương và bảo hiểm, chiết khấu, hàng bán bị trả lại, tạm ứng, vay vốn)"*
- *"Cần kiểm tra hóa đơn điện tử (HĐĐT) theo Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC (ký hiệu mẫu số, ký hiệu hóa đơn, mã CQT, xử lý hóa đơn sai sót điều chỉnh/thay thế)"*
- *"Cần rà soát tính hợp lý, hợp lệ, hợp pháp của bộ chứng từ để đủ điều kiện khấu trừ VAT và tính chi phí được trừ khi tính thuế TNDN (ngưỡng thanh toán không dùng tiền mặt từ 20 triệu đồng trở lên)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
