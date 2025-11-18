# 📊 CSV Test Reporter - Hướng Dẫn Sử Dụng

## ✨ Tính Năng Mới

Sau khi chạy test, kết quả sẽ **tự động được lưu vào file CSV** để dễ dàng:
- ✅ Lưu trữ và theo dõi lịch sử test
- ✅ Phân tích kết quả trong Excel/Google Sheets
- ✅ So sánh giữa các lần chạy test
- ✅ Tạo báo cáo cho team/management

## 🚀 Cách Sử Dụng

### 1. Chạy Test Như Bình Thường

```powershell
# Chạy tất cả tests với CSV reporter (mặc định)
npm test

# Chạy với spec reporter (console only)
npm run test:spec

# Chạy với CSV reporter (explicitly)
npm run test:csv

# Chạy specific test suite (cũng tạo CSV)
npm run test:smoke
npm run test:auth
npm run test:cart
```

### 2. Xem Kết Quả

Sau khi test chạy xong, bạn sẽ thấy thông báo:

```
📊 CSV Report saved to: E:\appdoan\FoodDeliveryApp\appium-tests\test-reports\test-results-2024-01-15T10-30-45.csv
📈 Test Summary: 48 passed, 3 failed, 51 total
⏱️  Total Duration: 125.50s
```

## 📁 File CSV Được Tạo

### Location
```
appium-tests/
└── test-reports/
    ├── test-results-2024-01-15T10-30-45.csv  (với timestamp)
    ├── test-results-2024-01-15T14-20-30.csv  (mỗi lần chạy tạo file mới)
    └── latest.csv                             (luôn là kết quả mới nhất)
```

### Format CSV

**Chi tiết từng test case:**
```csv
Suite,Test Name,Status,Duration (ms),Error,Timestamp
"Authentication Tests","should login successfully",PASS,2500,,2024-01-15T10:30:45Z
"Cart Tests","should add item to cart",FAIL,1800,"Element not found",2024-01-15T10:30:48Z
"Food Browsing","should search food",PASS,1200,,2024-01-15T10:30:50Z
```

**Phần tổng kết:**
```csv
SUMMARY
Total Tests,51
Passed,48
Failed,3
Pass Rate,94.12%
Total Duration,125000ms
Start Time,2024-01-15T10:30:00.000Z
End Time,2024-01-15T10:32:05.000Z
```

## 📊 Mở và Phân Tích Kết Quả

### Trong Excel

1. **Mở file CSV:**
   - Double-click file CSV
   - Hoặc: Excel → Open → Chọn file CSV
   - Delimiter: Comma (,)

2. **Phân tích:**
   - Filter theo Status để tìm tests failed
   - Sort theo Duration để tìm tests chậm nhất
   - Tạo Pivot Table để group theo Suite
   - Tạo Chart để visualize kết quả

### Trong Google Sheets

1. **Import:**
   - File → Import → Upload file CSV
   - Separator type: Comma

2. **Analyze:**
   - Dùng Filter để tìm failed tests
   - Dùng Sort để sắp xếp
   - Tạo Charts để visualize

### Trong VS Code

1. **Install Extension:**
   - Tìm và cài "Excel Viewer" extension

2. **Xem file:**
   - Click chuột phải vào file CSV
   - Chọn "Open Preview"

## 🎯 Use Cases

### 1. Theo Dõi Lịch Sử Test

```powershell
# Mỗi lần chạy tạo file mới với timestamp
# Giữ lại để so sánh xu hướng theo thời gian
```

### 2. So Sánh Giữa 2 Lần Chạy

```excel
# Mở 2 files CSV trong Excel
# Dùng VLOOKUP hoặc Compare Side by Side
# Tìm tests mới fail hoặc mới pass
```

### 3. Báo Cáo Cho Team

```
# Copy Summary section
# Gửi qua email hoặc Slack
# Attach file CSV đầy đủ nếu cần
```

### 4. Phát Hiện Flaky Tests

```excel
# So sánh nhiều file CSV
# Tìm tests có kết quả thay đổi PASS/FAIL
# Cải thiện độ ổn định
```

### 5. Performance Tracking

```excel
# Compare Duration giữa các lần chạy
# Tìm tests có duration tăng bất thường
# Optimize tests chậm
```

## 📈 Excel Tips

### Filter Tests Failed

```
1. Click vào header row
2. Data → Filter
3. Click dropdown ở cột "Status"
4. Chỉ chọn "FAIL"
```

### Find Slowest Tests

```
1. Click vào cột "Duration (ms)"
2. Data → Sort → Largest to Smallest
3. Top 10 là tests chậm nhất
```

### Calculate Pass Rate By Suite

```
1. Insert Pivot Table
2. Rows: Suite
3. Values: Count of Status
4. Filter: Status = PASS và FAIL
5. Add calculated field for %
```

### Create Chart

```
1. Select Summary data
2. Insert → Chart
3. Chọn Pie Chart cho Pass/Fail ratio
4. Hoặc Bar Chart cho Duration by Suite
```

## 🔧 Customization

### Thay Đổi Location

Edit `helpers/csvReporter.ts`:

```typescript
const reportDir = path.resolve(__dirname, '../custom-reports');
```

### Thêm Columns

Edit `helpers/csvReporter.ts`:

```typescript
const header = 'Suite,Test Name,Status,Duration,Error,Browser,Platform,Timestamp\n';
```

### Format Khác

Có thể modify reporter để export:
- JSON format
- XML format
- HTML format
- Custom format

## 📝 Example Workflow

```powershell
# 1. Chạy tests
npm test

# 2. Kiểm tra console output
# 📊 CSV Report saved to: test-reports/test-results-2024-01-15T10-30-45.csv
# 📈 Test Summary: 48 passed, 3 failed, 51 total

# 3. Mở file CSV trong Excel
# - Double-click file CSV
# - Hoặc open trong VS Code với Excel Viewer extension

# 4. Phân tích kết quả
# - Filter failed tests
# - Check error messages
# - Review duration

# 5. Fix issues và chạy lại
npm test

# 6. Compare với lần chạy trước
# - Open cả 2 files
# - So sánh kết quả
```

## 🎉 Benefits

✅ **Automatic** - Không cần config gì thêm
✅ **History** - Lưu tất cả lần chạy
✅ **Easy Analysis** - Excel/Google Sheets friendly
✅ **Shareable** - Dễ share với team
✅ **Comparison** - So sánh giữa các lần chạy
✅ **Trends** - Theo dõi xu hướng theo thời gian

## 🆘 Troubleshooting

### File CSV không được tạo

```powershell
# Check folder exists
ls test-reports/

# Run with explicit reporter
npm run test:csv
```

### File CSV không mở được trong Excel

```
# Đảm bảo file không bị corrupt
# Try open trong Notepad++ hoặc VS Code trước
# Check encoding là UTF-8
```

### Muốn disable CSV reporter

```powershell
# Dùng spec reporter
npm run test:spec
```

---

**Happy Testing! 📊✨**