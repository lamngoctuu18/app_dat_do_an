import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootState } from '../store';
import { RootStackParamList } from '../navigation/AppNavigator';
import { logout } from '../store/authSlice';

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface MenuItem {
  id: string;
  title: string;
  icon: string;
  description?: string;
  action: () => void;
  showArrow?: boolean;
  color?: string;
}

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const dispatch = useDispatch();
  
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất?',
      [
        { text: 'Hủy', style: 'cancel' },
        { 
          text: 'Đăng xuất', 
          onPress: () => {
            dispatch(logout());
            // Navigation will be handled automatically by AppNavigator
          }
        },
      ]
    );
  };

  const showComingSoon = (feature: string) => {
    Alert.alert(
      'Sắp có',
      `Tính năng ${feature} sẽ được phát triển trong phiên bản tiếp theo!`
    );
  };

  const menuItems: MenuItem[] = [
    {
      id: '1',
      title: 'Địa chỉ giao hàng',
      icon: 'location-outline',
      description: 'Quản lý địa chỉ nhận hàng',
      action: () => showComingSoon('Quản lý địa chỉ'),
      showArrow: true,
    },
    {
      id: '2',
      title: 'Phương thức thanh toán',
      icon: 'card-outline',
      description: 'Thẻ tín dụng, ví điện tử',
      action: () => showComingSoon('Quản lý thanh toán'),
      showArrow: true,
    },
    {
      id: '3',
      title: 'Lịch sử đơn hàng',
      icon: 'time-outline',
      description: 'Xem tất cả đơn hàng đã đặt',
      action: () => showComingSoon('Lịch sử đơn hàng'),
      showArrow: true,
    },
    {
      id: '4',
      title: 'Yêu thích',
      icon: 'heart-outline',
      description: 'Món ăn yêu thích của bạn',
      action: () => showComingSoon('Danh sách yêu thích'),
      showArrow: true,
    },
    {
      id: '5',
      title: 'Mã giảm giá',
      icon: 'pricetag-outline',
      description: 'Ưu đãi và khuyến mãi',
      action: () => showComingSoon('Mã giảm giá'),
      showArrow: true,
    },
    {
      id: '6',
      title: 'Thông báo',
      icon: 'notifications-outline',
      description: 'Cài đặt thông báo',
      action: () => showComingSoon('Cài đặt thông báo'),
      showArrow: true,
    },
    {
      id: '7',
      title: 'Hỗ trợ khách hàng',
      icon: 'help-circle-outline',
      description: 'Liên hệ với chúng tôi',
      action: () => showComingSoon('Hỗ trợ khách hàng'),
      showArrow: true,
    },
    {
      id: '8',
      title: 'Về chúng tôi',
      icon: 'information-circle-outline',
      description: 'Thông tin ứng dụng',
      action: () => showComingSoon('Thông tin ứng dụng'),
      showArrow: true,
    },
    {
      id: '9',
      title: 'Đăng xuất',
      icon: 'log-out-outline',
      action: handleLogout,
      showArrow: false,
      color: '#FF6B6B',
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
      }}>
        <Text style={{
          fontSize: 20,
          fontWeight: 'bold',
          color: '#2d3436',
        }}>
          Tài khoản
        </Text>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color="#2d3436" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Profile Card */}
        <View style={{
          backgroundColor: '#fff',
          margin: 16,
          borderRadius: 16,
          padding: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          elevation: 5,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {/* Avatar */}
            <View style={{
              width: 80,
              height: 80,
              backgroundColor: '#FF6B6B',
              borderRadius: 40,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 16,
            }}>
              {user?.avatar ? (
                // Image component would go here if avatar URL exists
                <Text style={{ fontSize: 32, color: '#fff' }}>👤</Text>
              ) : (
                <Text style={{
                  fontSize: 32,
                  fontWeight: 'bold',
                  color: '#fff',
                }}>
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </Text>
              )}
            </View>

            {/* User Info */}
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#2d3436',
                marginBottom: 4,
              }}>
                {user?.name || 'Người dùng'}
              </Text>
              <Text style={{
                fontSize: 16,
                color: '#636e72',
                marginBottom: 2,
              }}>
                {user?.email || 'email@example.com'}
              </Text>
              {user?.phone && (
                <Text style={{
                  fontSize: 14,
                  color: '#636e72',
                }}>
                  {user.phone}
                </Text>
              )}
            </View>

            {/* Edit Button */}
            <TouchableOpacity
              style={{
                padding: 8,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#FF6B6B',
              }}
              onPress={() => showComingSoon('Chỉnh sửa thông tin')}
            >
              <Ionicons name="pencil" size={20} color="#FF6B6B" />
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={{
            flexDirection: 'row',
            marginTop: 20,
            paddingTop: 20,
            borderTopWidth: 1,
            borderTopColor: '#e1e5e9',
          }}>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#FF6B6B',
                marginBottom: 4,
              }}>
                12
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#636e72',
              }}>
                Đơn hàng
              </Text>
            </View>
            
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#FFD93D',
                marginBottom: 4,
              }}>
                4.8
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#636e72',
              }}>
                Đánh giá
              </Text>
            </View>
            
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#4CAF50',
                marginBottom: 4,
              }}>
                Gold
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#636e72',
              }}>
                Hạng thành viên
              </Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={{
          backgroundColor: '#fff',
          marginHorizontal: 16,
          marginBottom: 16,
          borderRadius: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          elevation: 5,
        }}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 16,
                borderBottomWidth: index < menuItems.length - 1 ? 1 : 0,
                borderBottomColor: '#f1f3f4',
              }}
              onPress={item.action}
            >
              <View style={{
                width: 40,
                height: 40,
                backgroundColor: item.color ? `${item.color}15` : '#f8f9fa',
                borderRadius: 20,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16,
              }}>
                <Ionicons 
                  name={item.icon as any} 
                  size={20} 
                  color={item.color || '#636e72'} 
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: item.color || '#2d3436',
                  marginBottom: item.description ? 2 : 0,
                }}>
                  {item.title}
                </Text>
                {item.description && (
                  <Text style={{
                    fontSize: 14,
                    color: '#636e72',
                  }}>
                    {item.description}
                  </Text>
                )}
              </View>

              {item.showArrow && (
                <Ionicons 
                  name="chevron-forward" 
                  size={20} 
                  color="#636e72" 
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* App Version */}
        <View style={{
          alignItems: 'center',
          paddingVertical: 20,
          paddingHorizontal: 16,
        }}>
          <Text style={{
            fontSize: 14,
            color: '#636e72',
            marginBottom: 4,
          }}>
            FoodieExpress
          </Text>
          <Text style={{
            fontSize: 12,
            color: '#adb5bd',
          }}>
            Version 1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}