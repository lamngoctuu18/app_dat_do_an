# 🎯 Hướng Dẫn Chạy Tests - FoodieExpress App

## ✅ Đã Hoàn Thành

✓ Tất cả dependencies đã được cài đặt
✓ Tất cả TypeScript errors đã được sửa
✓ 51 test cases sẵn sàng chạy
✓ Framework đã được cấu hình đầy đủ

## 🚀 Cách Chạy Tests

⚠️ **QUAN TRỌNG**: Phải chạy theo đúng thứ tự, mỗi bước trong terminal riêng biệt!

### Bước 1: Cài đặt Appium (chỉ chạy 1 lần)

```powershell
npm install -g appium
appium driver install uiautomator2
```

### Bước 2: Khởi động Appium Server 🔴

Mở **Terminal 1** và giữ chạy:

```powershell
appium
```

✅ Bạn sẽ thấy: `[Appium] Welcome to Appium v2.x.x`
❌ Nếu không chạy bước này → Lỗi: `connect ECONNREFUSED 127.0.0.1:4723`

### Bước 3: Khởi động Android Emulator 🟢

Mở **Terminal 2** và chạy:

```powershell
# Xem danh sách AVDs
emulator -list-avds

# Khởi động emulator (chọn AVD phù hợp)
emulator -avd Pixel_4_API_33
```

Hoặc khởi động từ **Android Studio → AVD Manager**.

Kiểm tra emulator đã chạy:
```powershell
adb devices
# Kết quả: emulator-5554 device
```

### Bước 4: Build và Chạy App 🟡

Mở **Terminal 3** và chạy:

```powershell
cd E:\appdoan\FoodDeliveryApp

# Build app lần đầu
npm run android

# Hoặc chạy Expo (cho development)
npx expo start
```

✅ Đợi app hiển thị trên emulator

### Bước 5: Chạy Tests 🔵

Mở **Terminal 4** và chạy:

```powershell
cd E:\appdoan\FoodDeliveryApp\appium-tests
npm test
```

✅ Kết quả sẽ được lưu vào file CSV tự động!

## 📋 Các Lệnh Test Có Sẵn

```powershell
# Chạy tất cả tests
npm test

# Chạy smoke tests (nhanh nhất - 4 tests)
npm run test:smoke

# Chạy authentication tests (12 tests)
npm run test:auth

# Chạy cart management tests (12 tests)
npm run test:cart

# Chạy food browsing tests (15 tests)
npm run test:browsing

# Chạy profile tests (8 tests)
npm run test:profile
```

## 🎨 Cấu Trúc Test Framework

```
appium-tests/
├── 📁 config/           # Cấu hình test
├── 📁 helpers/          # Tiện ích test
├── 📁 pages/            # Page Object Model (7 pages)
├── 📁 tests/            # Test suites (5 files, 51 tests)
├── 📁 screenshots/      # Ảnh chụp lỗi (tự động)
└── 📄 Các file config
```

## 📊 Test Coverage

| Test Suite | Số Tests | Mô Tả |
|------------|---------|-------|
| Smoke Tests | 4 | Các luồng quan trọng nhất |
| Authentication | 12 | Đăng nhập, đăng ký, validation |
| Food Browsing | 15 | Tìm kiếm, lọc, hiển thị |
| Cart Management | 12 | Thêm, xóa, tính toán |
| Profile | 8 | Hiển thị, điều hướng, đăng xuất |
| **TỔNG** | **51** | **Toàn bộ tính năng app** |

## 🔧 Cấu Hình

### Thay Đổi Device

Sửa file `config/config.ts`:

```typescript
'appium:deviceName': 'emulator-5554',  // Tên device của bạn
'appium:platformVersion': '13.0',      // Phiên bản Android
```

### Thay Đổi Timeout

Sửa file `.mocharc.json`:

```json
{
  "timeout": 300000  // 5 phút (300000ms)
}
```

## 🐛 Xử Lý Lỗi Thường Gặp

### 1. "Appium server not running"

**Giải pháp:**
```powershell
appium
```

### 2. "No devices found"

**Giải pháp:**
```powershell
# Khởi động emulator
emulator -avd Pixel_4_API_33

# Kiểm tra
adb devices
```

### 3. "App not installed"

**Giải pháp:**
```powershell
cd E:\appdoan\FoodDeliveryApp
npm run android
```

### 4. "Test timeout"

**Giải pháp:**
- Tăng timeout trong `.mocharc.json`
- Kiểm tra app đang chạy
- Kiểm tra Appium server đang chạy

### 5. "Element not found"

**Giải pháp:**
- App có thể chưa load xong
- Kiểm tra app có đang hiển thị đúng màn hình không
- Xem screenshot trong folder `screenshots/`

## 📸 Screenshots

Khi test thất bại, ảnh chụp màn hình tự động được lưu vào:
```
appium-tests/screenshots/
```

Tên file có format:
```
failed_<test_name>_<timestamp>.png
```

## 📝 Kết Quả Test

### Kết quả thành công:
```
  Smoke Tests - Critical User Journeys
    ✓ Critical Path: Login → Browse → Add to Cart → View Cart → Logout (25s)
    ✓ Quick Smoke: App Launch and Navigation (5s)
    ✓ Quick Smoke: Category Filtering (2s)
    ✓ Quick Smoke: Cart Badge Update (3s)

  51 passing (2m 15s)
```

### Kết quả có lỗi:
```
  1) Cart Management Tests
     should add item to cart:
     
     AssertionError: expected false to be true
     
     Screenshot saved: screenshots/failed_add_to_cart_1234567890.png
```

## 🎯 Test Demo Credentials

```
Email: demo@foodie.com
Password: 123456
Name: Demo User
Phone: 0123456789
```

## 📚 Tài Liệu Bổ Sung

- `README.md` - Hướng dẫn đầy đủ
- `QUICKSTART.md` - Bắt đầu nhanh 5 phút
- `SETUP.md` - Chi tiết framework

## ✨ Tính Năng Framework

- ✅ Page Object Model pattern
- ✅ TypeScript với type safety
- ✅ Tự động chụp ảnh khi lỗi
- ✅ 20+ helper methods
- ✅ Cross-platform (Android/iOS)
- ✅ Mocha test runner
- ✅ Chai assertions
- ✅ WebdriverIO integration

## 🎉 Sẵn Sàng Test!

Framework của bạn đã sẵn sàng. Chỉ cần:

1. ✅ Dependencies đã được cài (`npm install` đã chạy)
2. ✅ TypeScript errors đã được sửa
3. ✅ Cấu hình đã hoàn chỉnh

**Bắt đầu ngay:**

```powershell
# Terminal 1: Khởi động Appium
appium

# Terminal 2: Khởi động emulator
emulator -avd Pixel_4_API_33

# Terminal 3: Build app
cd E:\appdoan\FoodDeliveryApp
npm run android

# Terminal 4: Chạy tests
cd E:\appdoan\FoodDeliveryApp\appium-tests
npm test
```

Chúc bạn test thành công! 🚀