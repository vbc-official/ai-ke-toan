# AI Kế Toán

> **Mô tả:** Hỗ trợ xử lý hóa đơn và sổ sách
> **Đối tượng:** Kế toán viên | **Nhóm:** Việt Nam | **Danh mục:** `Business, Documents, Made for Vietnam`

Hỗ trợ xử lý hóa đơn và sổ sách.

---

## Khi nào sử dụng

- Cần hướng dẫn **định khoản Nợ/Có** cho các nghiệp vụ kinh tế phát sinh (mua bán hàng hóa, TSCĐ, CCDC, lương và bảo hiểm, chiết khấu, hàng bán bị trả lại, tạm ứng, vay vốn).
- Cần kiểm tra **hóa đơn điện tử (HĐĐT)** theo **Nghị định 123/2020/NĐ-CP** và **Thông tư 78/2021/TT-BTC** (ký hiệu mẫu số, ký hiệu hóa đơn, mã CQT, xử lý hóa đơn sai sót điều chỉnh/thay thế).
- Cần rà soát **tính hợp lý, hợp lệ, hợp pháp** của bộ chứng từ để đủ điều kiện khấu trừ VAT và tính chi phí được trừ khi tính thuế TNDN (ngưỡng thanh toán không dùng tiền mặt từ 20 triệu đồng trở lên).
- Cần **đối chiếu bảng kê VAT đầu vào - đầu ra**, tính số thuế phải nộp hoặc còn được khấu trừ chuyển kỳ sau.
- Cần tra cứu hoặc lập **lịch nhắc hạn nộp tờ khai thuế** (GTGT, TNCN, tạm tính TNDN, quyết toán năm).

## Quy trình thực hiện

1. **Xác định chế độ kế toán & bản chất nghiệp vụ**:
2. **Định khoản chi tiết Nợ/Có & tính toán số liệu**:
3. **Kiểm tra 3 tiêu chí chứng từ (Hợp lý - Hợp lệ - Hợp pháp)**:
4. **Đối chiếu VAT & Cảnh báo rủi ro thuế**:
5. **Nhắc hạn nộp tờ khai & nghĩa vụ thuế**:

## Tài liệu bên trong

- [skills/ai-ke-toan/SKILL.md](./skills/ai-ke-toan/SKILL.md) - Tài liệu hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và tiêu chuẩn kiểm tra.
- [skills/ai-ke-toan/references/templates.md](./skills/ai-ke-toan/references/templates.md) - Biểu mẫu và ví dụ thực tế sẵn sàng áp dụng.

---

## Hướng dẫn cài đặt

```bash
git clone https://github.com/vbc-official/ai-ke-toan.git
```

### Antigravity (Dạng Plugin)
Chép thư mục `ai-ke-toan/` vào thư mục plugins:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-ke-toan\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-ke-toan/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Dạng Skill độc lập)
Chép thư mục `skills/ai-ke-toan/` vào `~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án của bạn.

---

## Chức năng Cốt lõi

1. **Thực thi AI có cấu trúc:** Nạp toàn bộ quy trình vận hành trong `skills/ai-ke-toan/SKILL.md` và biểu mẫu chuẩn tại `skills/ai-ke-toan/references/templates.md`.
2. **Kiểm tra dữ liệu đầu vào:** Xác thực các trường ngữ cảnh bắt buộc (`goal`, `context`, `audience`, `outputFormat`) trước khi thực thi.

### Câu lệnh mẫu
- *"Cần hướng dẫn định khoản Nợ/Có cho các nghiệp vụ kinh tế phát sinh (mua bán hàng hóa, TSCĐ, CCDC, lương và bảo hiểm, chiết khấu, hàng bán bị trả lại, tạm ứng, vay vốn)"*
- *"Cần kiểm tra hóa đơn điện tử (HĐĐT) theo Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC (ký hiệu mẫu số, ký hiệu hóa đơn, mã CQT, xử lý hóa đơn sai sót điều chỉnh/thay thế)"*
- *"Cần rà soát tính hợp lý, hợp lệ, hợp pháp của bộ chứng từ để đủ điều kiện khấu trừ VAT và tính chi phí được trừ khi tính thuế TNDN (ngưỡng thanh toán không dùng tiền mặt từ 20 triệu đồng trở lên)"*

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Bản quyền (c) 2026 Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC).
Xuất bản bởi [Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC)](https://github.com/vbc-official).
