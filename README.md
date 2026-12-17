# AI Kế Toán (`AI-25`)

> **Hỗ trợ xử lý hóa đơn và sổ sách.** — Dành cho **Kế toán viên** | Phân nhóm: **Việt Nam** | Danh mục: `Business, Documents, Made for Vietnam`

Hỗ trợ xử lý hóa đơn và sổ sách.

---

## Khi nào sử dụng (When to Use)

- Cần hướng dẫn **định khoản Nợ/Có** cho các nghiệp vụ kinh tế phát sinh (mua bán hàng hóa, TSCĐ, CCDC, lương và bảo hiểm, chiết khấu, hàng bán bị trả lại, tạm ứng, vay vốn).
- Cần kiểm tra **hóa đơn điện tử (HĐĐT)** theo **Nghị định 123/2020/NĐ-CP** và **Thông tư 78/2021/TT-BTC** (ký hiệu mẫu số, ký hiệu hóa đơn, mã CQT, xử lý hóa đơn sai sót điều chỉnh/thay thế).
- Cần rà soát **tính hợp lý, hợp lệ, hợp pháp** của bộ chứng từ để đủ điều kiện khấu trừ VAT và tính chi phí được trừ khi tính thuế TNDN (ngưỡng thanh toán không dùng tiền mặt từ 20 triệu đồng trở lên).
- Cần **đối chiếu bảng kê VAT đầu vào – đầu ra**, tính số thuế phải nộp hoặc còn được khấu trừ chuyển kỳ sau.
- Cần tra cứu hoặc lập **lịch nhắc hạn nộp tờ khai thuế** (GTGT, TNCN, tạm tính TNDN, quyết toán năm).

## Quy trình thực hiện (Workflow)

1. **Xác định chế độ kế toán & bản chất nghiệp vụ**:
2. **Định khoản chi tiết Nợ/Có & tính toán số liệu**:
3. **Kiểm tra 3 tiêu chí chứng từ (Hợp lý – Hợp lệ – Hợp pháp)**:
4. **Đối chiếu VAT & Cảnh báo rủi ro thuế**:
5. **Nhắc hạn nộp tờ khai & nghĩa vụ thuế**:

## Tài liệu bên trong

- [skills/ai-ke-toan/SKILL.md](./skills/ai-ke-toan/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-ke-toan/references/templates.md](./skills/ai-ke-toan/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-ke-toan.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-ke-toan/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-ke-toan\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-ke-toan/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-ke-toan/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
