import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootState } from '../store';
import { RootStackParamList } from '../navigation/AppNavigator';
import { applyPromo, removePromo, clearCart } from '../store/cartSlice';
import { Address, PaymentMethod, PromoCode } from '../types';

type CheckoutScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Checkout'>;

// Mock data
const addresses: Address[] = [
  {
    id: '1',
    title: 'Nhà riêng',
    address: '123 Nguyễn Văn Cừ, Quận 5, TP.HCM',
    coordinates: { latitude: 10.7544, longitude: 106.6667 },
    isDefault: true,
  },
  {
    id: '2',
    title: 'Văn phòng',
    address: '456 Lê Văn Sỹ, Quận 3, TP.HCM',
    coordinates: { latitude: 10.7769, longitude: 106.6955 },
    isDefault: false,
  },
];

const paymentMethods: PaymentMethod[] = [
  {
    id: '1',
    type: 'cod',
    title: 'Thanh toán khi nhận hàng',
    details: 'Tiền mặt',
    isDefault: true,
  },
  {
    id: '2',
    type: 'card',
    title: 'Thẻ tín dụng',
    details: '**** **** **** 1234',
    isDefault: false,
  },
  {
    id: '3',
    type: 'momo',
    title: 'MoMo',
    details: '0901234567',
    isDefault: false,
  },
];

const promoCodes: PromoCode[] = [
  {
    code: 'WELCOME30',
    discount: 30,
    type: 'percentage',
    minOrderAmount: 100000,
  },
  {
    code: 'FREESHIP',
    discount: 30000,
    type: 'fixed',
    minOrderAmount: 200000,
  },
];

export default function CheckoutScreen() {
  const navigation = useNavigation<CheckoutScreenNavigationProp>();
  const dispatch = useDispatch();
  
  const { items, subtotal, tax, deliveryFee, total, appliedPromo } = useSelector(
    (state: RootState) => state.cart
  );

  const [selectedAddress, setSelectedAddress] = useState(addresses[0]);
  const [selectedPayment, setSelectedPayment] = useState(paymentMethods[0]);
  const [promoCode, setPromoCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleApplyPromo = () => {
    const promo = promoCodes.find(p => p.code.toLowerCase() === promoCode.toLowerCase());
    
    if (!promo) {
      Alert.alert('Lỗi', 'Mã giảm giá không hợp lệ');
      return;
    }
    
    if (promo.minOrderAmount && subtotal < promo.minOrderAmount) {
      Alert.alert(
        'Lỗi', 
        `Đơn hàng tối thiểu ${promo.minOrderAmount.toLocaleString('vi-VN')}đ để sử dụng mã này`
      );
      return;
    }
    
    dispatch(applyPromo(promo));
    setPromoCode('');
    Alert.alert('Thành công', 'Áp dụng mã giảm giá thành công!');
  };

  const handleRemovePromo = () => {
    dispatch(removePromo());
  };

  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      Alert.alert('Lỗi', 'Giỏ hàng trống');
      return;
    }

    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsProcessing(false);
      dispatch(clearCart());
      
      Alert.alert(
        'Đặt hàng thành công!',
        `Đơn hàng của bạn đã được xác nhận.\nThời gian giao hàng dự kiến: 25-35 phút.\nTổng tiền: ${total.toLocaleString('vi-VN')}đ`,
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('MainTabs', { screen: 'Home' } as any),
          },
        ]
      );
    }, 2000);
  };

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'cod': return 'cash-outline';
      case 'card': return 'card-outline';
      case 'momo': return 'wallet-outline';
      default: return 'card-outline';
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
      }}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={{ marginRight: 16 }}
        >
          <Ionicons name="arrow-back" size={24} color="#2d3436" />
        </TouchableOpacity>
        <Text style={{
          fontSize: 20,
          fontWeight: 'bold',
          color: '#2d3436',
        }}>
          Thanh toán
        </Text>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 150 }}
      >
        {/* Delivery Address */}
        <View style={{
          backgroundColor: '#fff',
          margin: 16,
          borderRadius: 16,
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          elevation: 5,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <Ionicons name="location" size={20} color="#FF6B6B" />
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
              marginLeft: 8,
            }}>
              Địa chỉ giao hàng
            </Text>
          </View>

          {addresses.map((address) => (
            <TouchableOpacity
              key={address.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                marginBottom: 8,
                borderRadius: 12,
                borderWidth: 2,
                borderColor: selectedAddress.id === address.id ? '#FF6B6B' : '#e1e5e9',
                backgroundColor: selectedAddress.id === address.id ? '#fff5f5' : '#fff',
              }}
              onPress={() => setSelectedAddress(address)}
            >
              <View style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                borderWidth: 2,
                borderColor: selectedAddress.id === address.id ? '#FF6B6B' : '#e1e5e9',
                backgroundColor: selectedAddress.id === address.id ? '#FF6B6B' : 'transparent',
                marginRight: 12,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {selectedAddress.id === address.id && (
                  <View style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#fff',
                  }} />
                )}
              </View>
              
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: selectedAddress.id === address.id ? '#FF6B6B' : '#2d3436',
                  marginBottom: 4,
                }}>
                  {address.title}
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: '#636e72',
                }}>
                  {address.address}
                </Text>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 12,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#FF6B6B',
              borderStyle: 'dashed',
            }}
          >
            <Ionicons name="add" size={20} color="#FF6B6B" />
            <Text style={{
              marginLeft: 8,
              color: '#FF6B6B',
              fontWeight: 'bold',
            }}>
              Thêm địa chỉ mới
            </Text>
          </TouchableOpacity>
        </View>

        {/* Payment Method */}
        <View style={{
          backgroundColor: '#fff',
          marginHorizontal: 16,
          marginBottom: 16,
          borderRadius: 16,
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          elevation: 5,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <Ionicons name="card" size={20} color="#FF6B6B" />
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
              marginLeft: 8,
            }}>
              Phương thức thanh toán
            </Text>
          </View>

          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                marginBottom: 8,
                borderRadius: 12,
                borderWidth: 2,
                borderColor: selectedPayment.id === method.id ? '#FF6B6B' : '#e1e5e9',
                backgroundColor: selectedPayment.id === method.id ? '#fff5f5' : '#fff',
              }}
              onPress={() => setSelectedPayment(method)}
            >
              <View style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                borderWidth: 2,
                borderColor: selectedPayment.id === method.id ? '#FF6B6B' : '#e1e5e9',
                backgroundColor: selectedPayment.id === method.id ? '#FF6B6B' : 'transparent',
                marginRight: 12,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {selectedPayment.id === method.id && (
                  <View style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#fff',
                  }} />
                )}
              </View>
              
              <Ionicons 
                name={getPaymentIcon(method.type) as any} 
                size={24} 
                color={selectedPayment.id === method.id ? '#FF6B6B' : '#636e72'} 
                style={{ marginRight: 12 }}
              />
              
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: selectedPayment.id === method.id ? '#FF6B6B' : '#2d3436',
                  marginBottom: 2,
                }}>
                  {method.title}
                </Text>
                {method.details && (
                  <Text style={{
                    fontSize: 14,
                    color: '#636e72',
                  }}>
                    {method.details}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Promo Code */}
        <View style={{
          backgroundColor: '#fff',
          marginHorizontal: 16,
          marginBottom: 16,
          borderRadius: 16,
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          elevation: 5,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <Ionicons name="pricetag" size={20} color="#FF6B6B" />
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
              marginLeft: 8,
            }}>
              Mã giảm giá
            </Text>
          </View>

          {appliedPromo ? (
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 12,
              backgroundColor: '#f0f8ff',
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#4CAF50',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                <Text style={{
                  marginLeft: 8,
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#4CAF50',
                }}>
                  {appliedPromo.code}
                </Text>
              </View>
              <TouchableOpacity onPress={handleRemovePromo}>
                <Ionicons name="close-circle" size={20} color="#FF6B6B" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <TextInput
                style={{
                  flex: 1,
                  borderWidth: 1,
                  borderColor: '#e1e5e9',
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  fontSize: 16,
                  backgroundColor: '#f8f9fa',
                  marginRight: 12,
                }}
                placeholder="Nhập mã giảm giá"
                value={promoCode}
                onChangeText={setPromoCode}
                autoCapitalize="characters"
              />
              <TouchableOpacity
                style={{
                  backgroundColor: promoCode ? '#FF6B6B' : '#e1e5e9',
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                }}
                onPress={handleApplyPromo}
                disabled={!promoCode}
              >
                <Text style={{
                  color: promoCode ? '#fff' : '#636e72',
                  fontWeight: 'bold',
                }}>
                  Áp dụng
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Order Summary */}
        <View style={{
          backgroundColor: '#fff',
          marginHorizontal: 16,
          borderRadius: 16,
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          elevation: 5,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <Ionicons name="receipt" size={20} color="#FF6B6B" />
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
              marginLeft: 8,
            }}>
              Chi tiết đơn hàng
            </Text>
          </View>

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ color: '#636e72' }}>Tạm tính ({items.length} món)</Text>
            <Text style={{ color: '#636e72' }}>
              {subtotal.toLocaleString('vi-VN')}đ
            </Text>
          </View>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ color: '#636e72' }}>Thuế (10%)</Text>
            <Text style={{ color: '#636e72' }}>
              {tax.toLocaleString('vi-VN')}đ
            </Text>
          </View>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ color: '#636e72' }}>Phí giao hàng</Text>
            <Text style={{ color: '#636e72' }}>
              {deliveryFee.toLocaleString('vi-VN')}đ
            </Text>
          </View>
          
          {appliedPromo && (
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}>
              <Text style={{ color: '#4CAF50' }}>
                Giảm giá ({appliedPromo.code})
              </Text>
              <Text style={{ color: '#4CAF50' }}>
                -{(appliedPromo.type === 'percentage' 
                  ? subtotal * (appliedPromo.discount / 100)
                  : appliedPromo.discount
                ).toLocaleString('vi-VN')}đ
              </Text>
            </View>
          )}
          
          <View style={{
            height: 1,
            backgroundColor: '#e1e5e9',
            marginVertical: 12,
          }} />
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
            }}>
              Tổng cộng
            </Text>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#FF6B6B',
            }}>
              {total.toLocaleString('vi-VN')}đ
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Section */}
      <View style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e1e5e9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 10,
      }}>
        <TouchableOpacity
          style={{
            backgroundColor: isProcessing ? '#ccc' : '#FF6B6B',
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
            shadowColor: '#FF6B6B',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
          onPress={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing && (
            <View style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              borderWidth: 2,
              borderColor: '#fff',
              borderTopColor: 'transparent',
              marginRight: 12,
            }} />
          )}
          <Text style={{
            color: '#fff',
            fontSize: 18,
            fontWeight: 'bold',
          }}>
            {isProcessing ? 'Đang xử lý...' : `Đặt hàng • ${total.toLocaleString('vi-VN')}đ`}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}