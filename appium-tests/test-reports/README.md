# Test Reports

Thư mục này chứa các file báo cáo test tự động được tạo sau mỗi lần chạy test.

## 📁 Các File Báo Cáo

### CSV Reports
- `test-results-YYYY-MM-DDThh-mm-ss.csv` - Báo cáo chi tiết với timestamp
- `latest.csv` - Luôn chứa kết quả test mới nhất

## 📊 Định Dạng CSV

Mỗi file CSV chứa:

### 1. Chi Tiết Test Cases
```csv
Suite,Test Name,Status,Duration (ms),Error,Timestamp
"Authentication Tests","should login successfully",PASS,2500,,2024-01-15T10:30:45Z
"Cart Tests","should add item to cart",FAIL,1800,"Element not found",2024-01-15T10:30:48Z
```

### 2. Tổng Kết
```csv
SUMMARY
Total Tests,51
Passed,48
Failed,3
Pass Rate,94.12%
Total Duration,125000ms
Start Time,2024-01-15T10:30:00Z
End Time,2024-01-15T10:32:05Z
```

## 📈 Mở File CSV

### Excel / Google Sheets
1. Mở Excel/Google Sheets
2. Import CSV file
3. Chọn delimiter: comma (,)
4. View và analyze kết quả

### VS Code
1. Install extension: "Excel Viewer"
2. Click chuột phải vào file CSV
3. Chọn "Open in Excel Viewer"

## 🔍 Phân Tích Kết Quả

### Tìm Test Thất Bại
```csv
# Lọc các dòng có Status = FAIL
Status = FAIL
```

### Test Chậm Nhất
```csv
# Sắp xếp theo Duration (ms) giảm dần
```

### Tỷ Lệ Pass Theo Suite
```csv
# Group by Suite và đếm PASS/FAIL
```

## 🗂️ Quản Lý Files

### Tự Động
- File mới được tạo sau mỗi lần chạy test
- `latest.csv` luôn được cập nhật với kết quả mới nhất

### Thủ Công
- Có thể xóa các file cũ để tiết kiệm dung lượng
- Nên giữ lại `latest.csv` để tham khảo nhanh

## 📅 Lịch Sử Test

Mỗi file có timestamp trong tên giúp:
- Theo dõi lịch sử test
- So sánh kết quả giữa các lần chạy
- Phát hiện regression

## 🎯 Tips

1. **Backup quan trọng**: Lưu file CSV của các lần test quan trọng
2. **Compare**: Dùng Excel để so sánh kết quả giữa 2 lần chạy
3. **Trends**: Tạo chart từ nhiều file để xem xu hướng
4. **CI/CD**: Có thể upload file CSV lên artifact storage

---

**Note**: Folder này được tự động tạo bởi CSV Reporter