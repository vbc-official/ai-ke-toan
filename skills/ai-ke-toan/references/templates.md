# Mẫu định khoản, Kiểm tra HĐĐT & Lịch nộp thuế (Templates & Worked Example)

## Template 1: Bảng kiểm tra Hợp lý - Hợp lệ - Hợp pháp Hóa đơn Điện tử (NĐ 123 & TT 78)

| Hạng mục kiểm tra | Tiêu chuẩn đạt | Trạng thái / Ghi chú |
|---|---|---|
| **1. Tính hợp pháp** | HĐĐT có mã CQT (hoặc không mã đủ ĐK), tra cứu trên `hoadondientu.gdt.gov.vn` trạng thái "Đã cấp mã/Hợp lệ". MST người bán đang hoạt động. | `[ ] Đạt / [ ] Cần rà soát` |
| **2. Tính hợp lệ** | Đúng Tên công ty, Địa chỉ, MST bên mua; đúng ký hiệu mẫu số (`1C24T...`), chữ ký số, đơn vị tính, số lượng, đơn giá, thuế suất (`8%`/`10%`). | `[ ] Đạt / [ ] Cần rà soát` |
| **3. Thanh toán >= 20tr** | Hóa đơn tổng thanh toán >= 20.000.000đ (hoặc nhiều HĐ cùng ngày 1 NCC >= 20tr) có **Ủy nhiệm chi / Chứng từ thanh toán không dùng tiền mặt**. | `[ ] Đạt / [ ] Không áp dụng` |
| **4. Hồ sơ đi kèm** | Hợp đồng kinh tế, Biên bản giao nhận/nghiệm thu, Phiếu nhập kho (nếu mua hàng hóa), Báo giá (nếu giá trị lớn). | `[ ] Đầy đủ / [ ] Thiếu` |

## Template 2: Bảng đối chiếu VAT & Nhắc hạn nộp tờ khai (Luật QLT 38/2019/QH14)

### Mẫu đối chiếu nhanh thuế GTGT kỳ kê khai
```text
- VAT đầu ra phát sinh trong kỳ (TK 33311):          {{vat_output}} VNĐ
- VAT đầu vào được khấu trừ trong kỳ (TK 133):        {{vat_input}} VNĐ
- VAT còn được khấu trừ kỳ trước chuyển sang [22]:    {{vat_prev_carry}} VNĐ
----------------------------------------------------------------------
=> Chênh lệch = Đầu ra - (Đầu vào + Kỳ trước):        {{vat_net}} VNĐ
   - Nếu > 0: Số thuế GTGT phải nộp kỳ này (Nộp NSNN).
   - Nếu < 0: Số thuế GTGT còn được khấu trừ chuyển kỳ sau.
```

### Lịch hạn nộp tờ khai thuế định kỳ
- **Kê khai theo Tháng (GTGT, TNCN)**: Chậm nhất ngày **20** của tháng tiếp theo.
- **Kê khai theo Quý (GTGT, TNCN, Báo cáo tình hình sử dụng hóa đơn nếu còn áp dụng)**: Chậm nhất ngày **cuối cùng của tháng đầu tiên** của quý tiếp theo (30/04, 31/07, 31/10, 31/01).
- **Tạm nộp thuế TNDN quý**: Tổng số thuế TNDN đã tạm nộp của 04 quý không được thấp hơn **80%** số thuế TNDN phải nộp theo quyết toán năm (hạn nộp chậm nhất 30/01 năm sau).
- **Quyết toán thuế năm (TNDN, TNCN) & BCTC**: Chậm nhất ngày **cuối cùng của tháng thứ 3** kể từ ngày kết thúc năm dương lịch (thường là **31/03**).

## Template 3: Quy trình xử lý Hóa đơn Điện tử sai sót (NĐ 123 & TT 78)

| Trường hợp sai sót | Cách xử lý chuẩn | Hồ sơ lưu trữ |
|---|---|---|
| **Sai tên, địa chỉ người mua** (Đúng MST, đúng số tiền) | Không lập lại hóa đơn. Thông báo cho người mua và gửi mẫu `04/SS-HĐĐT` lên CQT. | Thông báo gửi khách hàng + `04/SS-HĐĐT` có tiếp nhận CQT. |
| **Sai MST, tiền hàng, thuế suất, tên hàng hóa** | Chọn 1 trong 2 cách: (1) Lập HĐ **điều chỉnh** (ghi rõ điều chỉnh tăng/giảm cho HĐ số... ngày...); hoặc (2) Lập HĐ **thay thế** (ghi rõ thay thế cho HĐ số... ngày...). | Văn bản thỏa thuận hai bên + HĐ điều chỉnh/thay thế + `04/SS-HĐĐT` (nếu thuộc diện phải gửi). |
| **Hóa đơn đã lập có sai sót nhưng chưa gửi người mua** | Hủy hóa đơn trên phần mềm và gửi mẫu `04/SS-HĐĐT` (tính chất Hủy) đến CQT, sau đó lập hóa đơn mới đúng. | Bản lưu HĐ hủy + Thông báo `04/SS-HĐĐT` + HĐ mới. |

## Ví dụ minh họa hoàn chỉnh (Worked Example)

**Tình huống:** Công ty TNHH ABC (áp dụng **Thông tư 200/2014/TT-BTC**, kê khai VAT theo **Quý**, phương pháp khấu trừ) mua 01 máy chủ (Server) dùng cho phòng IT với giá chưa thuế GTGT là `45.000.000đ`, thuế suất VAT `10%` (`4.500.000đ`), tổng thanh toán `49.500.000đ`. Công ty thanh toán 100% qua chuyển khoản ngân hàng (Ủy nhiệm chi).

**Đầu ra chuẩn:**
1. **Phân loại tài sản**: Nguyên giá `45.000.000đ >= 30.000.000đ` và thời gian sử dụng > 1 năm -> Ghi nhận là **Tài sản cố định hữu hình (TK 211)** theo TT 45/2013/TT-BTC.
2. **Định khoản (TT 200)**:
   - *Khi nhận máy và hóa đơn GTGT*:
     - Nợ TK 211 (TSCĐ hữu hình): `45.000.000` VNĐ
     - Nợ TK 1332 (Thuế GTGT được khấu trừ của TSCĐ): `4.500.000` VNĐ
     - Có TK 331 (Phải trả người bán): `49.500.000` VNĐ
   - *Khi thanh toán qua ngân hàng (UNC)*:
     - Nợ TK 331: `49.500.000` VNĐ
     - Có TK 1121 (Tiền gửi ngân hàng VNĐ): `49.500.000` VNĐ
3. **Kiểm tra chứng từ & Rủi ro**:
   - Tổng thanh toán `49.500.000đ >= 20.000.000đ` -> Bắt buộc lưu **Ủy nhiệm chi** (chứng từ ngân hàng) để được khấu trừ `4.500.000đ` VAT và tính khấu hao vào chi phí được trừ TNDN.
   - Hồ sơ đính kèm: Hóa đơn ĐT, Hợp đồng mua bán, Biên bản bàn giao & nghiệm thu đưa TSCĐ vào sử dụng, Thẻ TSCĐ.
4. **Tác động kê khai thuế**:
   - Kê khai vào chỉ tiêu `[23]` (Giá trị HHDV mua vào: `45.000.000`), `[24]` (Thuế GTGT: `4.500.000`), `[25]` (Thuế GTGT được khấu trừ: `4.500.000`) trên tờ khai `01/GTGT` của quý phát sinh.
   - Hạn nộp tờ khai chậm nhất là ngày cuối cùng của tháng đầu tiên của quý tiếp theo (ví dụ: phát sinh trong Quý II -> hạn nộp `31/07`).
   - Lưu ý bổ sung: Nếu tài sản đưa vào sử dụng ngay trong tháng, bắt đầu trích khấu hao từ ngày đưa vào sử dụng theo khung thời gian tại Phụ lục 1 Thông tư 45/2013/TT-BTC (thiết bị văn phòng/máy chủ thường 3-8 năm).
   - Bút toán trích khấu hao hàng tháng (TT 200): Nợ TK `6424` (Chi phí khấu hao TSCĐ quản lý DN) / Có TK `2141` (Hao mòn TSCĐ hữu hình).
