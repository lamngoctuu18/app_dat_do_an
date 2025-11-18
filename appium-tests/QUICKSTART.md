# Appium Test Framework - Quick Start Guide

## 🎯 Quick Setup (5 Minutes)

### Step 1: Install Appium
```powershell
npm install -g appium
appium driver install uiautomator2
```

### Step 2: Install Test Dependencies
```powershell
cd E:\appdoan\FoodDeliveryApp\appium-tests
npm install
```

### Step 3: Start Android Emulator
```powershell
# From Android Studio, or:
emulator -avd Pixel_4_API_33
```

### Step 4: Build React Native App
```powershell
cd E:\appdoan\FoodDeliveryApp
npm run android
```

### Step 5: Start Appium Server
```powershell
# In a new terminal
appium
```

### Step 6: Run Tests
```powershell
cd E:\appdoan\FoodDeliveryApp\appium-tests
npm test
```

## 📋 Available Test Commands

```powershell
# Run all tests
npm test

# Run smoke tests (critical paths)
npm run test:smoke

# Run authentication tests
npm run test:auth

# Run cart management tests
npm run test:cart

# Run food browsing tests
npm run test:browsing

# Run profile tests
npm run test:profile
```

## 🔧 Update Configuration

Edit `appium-tests/config/config.ts`:

```typescript
// Update device name to match your emulator
'appium:deviceName': 'emulator-5554',

// Update platform version
'appium:platformVersion': '13.0',

// Update app package (if different)
'appium:appPackage': 'com.fooddeliveryapp',
'appium:appActivity': '.MainActivity'
```

## ✅ Verify Setup

```powershell
# Check Appium installation
appium -v

# Check drivers
appium driver list

# Check emulator
adb devices

# Check Android setup
appium-doctor --android
```

## 🎨 Test Structure

```
✅ Smoke Tests (4 tests)
   - Critical user journey: Login → Browse → Add to Cart → Checkout → Logout
   - App launch and navigation
   - Category filtering
   - Cart badge update

✅ Authentication Tests (12 tests)
   - Login validation
   - Registration validation
   - Error handling
   - Demo credentials

✅ Food Browsing Tests (15 tests)
   - Search functionality
   - Category filtering
   - Food item display
   - Banner interaction

✅ Cart Tests (12 tests)
   - Add to cart
   - Quantity management
   - Price calculations
   - Remove items

✅ Profile Tests (8 tests)
   - Profile display
   - Menu navigation
   - Logout functionality
```

## 🐛 Common Issues

### "Appium not found"
```powershell
npm install -g appium
```

### "No devices found"
```powershell
# Start emulator first
emulator -avd Pixel_4_API_33

# Verify
adb devices
```

### "App not installed"
```powershell
# Build the app first
cd E:\appdoan\FoodDeliveryApp
npm run android
```

### "Tests timeout"
```powershell
# Increase timeout in .mocharc.json
"timeout": 600000  # 10 minutes
```

## 📸 Screenshots

Failed tests automatically capture screenshots to `appium-tests/screenshots/`

## 📊 Test Results

Results are displayed in terminal with:
- ✅ Passed tests in green
- ❌ Failed tests in red
- Execution time for each test

## 🚀 Next Steps

1. **Customize Tests**: Edit files in `appium-tests/tests/`
2. **Add Page Objects**: Create new pages in `appium-tests/pages/`
3. **Update Test Data**: Modify `appium-tests/helpers/testData.ts`
4. **Add Reporters**: Install mochawesome for HTML reports

## 📞 Support

Check the main README.md for detailed documentation and troubleshooting.

---

**Ready to test! 🎉**