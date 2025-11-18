export default {
  testCredentials: {
    email: 'demo@foodie.com',
    password: '123456',
    name: 'Demo User',
    phone: '0123456789'
  },
  
  testFoodItems: [
    {
      name: 'Pizza Hải Sản Cao Cấp',
      category: 'Pizza',
      basePrice: 199000
    },
    {
      name: 'Burger Bò Phô Mai',
      category: 'Burger',
      basePrice: 89000
    },
    {
      name: 'Sushi Cá Hồi',
      category: 'Sushi',
      basePrice: 149000
    }
  ],
  
  sizes: ['Small', 'Medium', 'Large'],
  
  toppings: [
    'Phô mai',
    'Xúc xích',
    'Nấm',
    'Hành tây',
    'Ớt chuông'
  ],
  
  categories: [
    'Tất cả',
    'Pizza',
    'Burger',
    'Sushi',
    'Salad',
    'Đồ uống'
  ],
  
  menuItems: [
    'Đơn hàng của tôi',
    'Địa chỉ giao hàng',
    'Phương thức thanh toán',
    'Ưu đãi của tôi',
    'Đánh giá & Nhận xét',
    'Cài đặt',
    'Trung tâm trợ giúp',
    'Giới thiệu bạn bè'
  ],
  
  errorMessages: {
    emptyEmail: 'Email không được để trống',
    invalidEmail: 'Email không hợp lệ',
    emptyPassword: 'Mật khẩu không được để trống',
    shortPassword: 'Mật khẩu phải có ít nhất 6 ký tự',
    emptyName: 'Tên không được để trống',
    invalidPhone: 'Số điện thoại không hợp lệ'
  },
  
  searchQueries: {
    valid: ['burger', 'pizza', 'sushi'],
    invalid: ['xyznonexistent123', '@#$%^'],
    special: ['Phở', 'Bánh mì']
  }
};