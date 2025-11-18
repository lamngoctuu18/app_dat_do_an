import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootState } from '../store';
import { RootStackParamList } from '../navigation/AppNavigator';
import { updateQuantity, removeFromCart } from '../store/cartSlice';

type CartScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CartScreen() {
  const navigation = useNavigation<CartScreenNavigationProp>();
  const dispatch = useDispatch();
  
  const { items, subtotal, tax, deliveryFee, total, promoDiscount } = useSelector(
    (state: RootState) => state.cart
  );

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      Alert.alert(
        'Xóa món ăn',
        'Bạn có chắc chắn muốn xóa món ăn này khỏi giỏ hàng?',
        [
          { text: 'Hủy', style: 'cancel' },
          { text: 'Xóa', onPress: () => dispatch(updateQuantity({ id: itemId, quantity: 0 })) },
        ]
      );
    } else {
      dispatch(updateQuantity({ id: itemId, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (itemId: string, itemName: string) => {
    Alert.alert(
      'Xóa món ăn',
      `Bạn có chắc chắn muốn xóa "${itemName}" khỏi giỏ hàng?`,
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', onPress: () => dispatch(removeFromCart(itemId)) },
      ]
    );
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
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
            Giỏ hàng
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Home' } as any)}>
            <Ionicons name="home-outline" size={24} color="#2d3436" />
          </TouchableOpacity>
        </View>

        <View style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 32,
        }}>
          <View style={{
            width: 120,
            height: 120,
            backgroundColor: '#fff',
            borderRadius: 60,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 3.84,
            elevation: 5,
          }}>
            <Ionicons name="bag-outline" size={48} color="#636e72" />
          </View>
          
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#2d3436',
            marginBottom: 8,
            textAlign: 'center',
          }}>
            Giỏ hàng trống
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: '#636e72',
            textAlign: 'center',
            marginBottom: 32,
            lineHeight: 24,
          }}>
            Bạn chưa có món ăn nào trong giỏ hàng.{'\n'}Hãy khám phá các món ăn ngon nhé!
          </Text>
          
          <TouchableOpacity
            style={{
              backgroundColor: '#FF6B6B',
              borderRadius: 12,
              paddingVertical: 16,
              paddingHorizontal: 32,
              shadowColor: '#FF6B6B',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 5,
            }}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Home' } as any)}
          >
            <Text style={{
              color: '#fff',
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Khám phá món ăn
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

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
          Giỏ hàng ({items.length})
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Home' } as any)}>
          <Ionicons name="home-outline" size={24} color="#2d3436" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 200 }}
      >
        {/* Cart Items */}
        <View style={{ padding: 16 }}>
          {items.map((item) => (
            <View
              key={item.id}
              style={{
                backgroundColor: '#fff',
                borderRadius: 16,
                padding: 16,
                marginBottom: 16,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3.84,
                elevation: 5,
              }}
            >
              <View style={{ flexDirection: 'row' }}>
                <Image
                  source={{ uri: item.foodItem.image }}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 12,
                    marginRight: 12,
                  }}
                  resizeMode="cover"
                />
                
                <View style={{ flex: 1 }}>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 8,
                  }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: '#2d3436',
                      flex: 1,
                      marginRight: 8,
                    }} numberOfLines={2}>
                      {item.foodItem.name}
                    </Text>
                    
                    <TouchableOpacity
                      onPress={() => handleRemoveItem(item.id, item.foodItem.name)}
                      style={{ padding: 4 }}
                    >
                      <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
                    </TouchableOpacity>
                  </View>
                  
                  {/* Size and Toppings */}
                  {(item.selectedSize || item.selectedToppings?.length) && (
                    <View style={{ marginBottom: 8 }}>
                      {item.selectedSize && (
                        <Text style={{
                          fontSize: 12,
                          color: '#636e72',
                          marginBottom: 2,
                        }}>
                          Kích thước: {item.selectedSize}
                        </Text>
                      )}
                      {item.selectedToppings && item.selectedToppings.length > 0 && (
                        <Text style={{
                          fontSize: 12,
                          color: '#636e72',
                        }}>
                          Topping: {item.selectedToppings.join(', ')}
                        </Text>
                      )}
                    </View>
                  )}
                  
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: '#FF6B6B',
                    }}>
                      {(item.foodItem.price * item.quantity).toLocaleString('vi-VN')}đ
                    </Text>
                    
                    {/* Quantity Controls */}
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: '#f8f9fa',
                      borderRadius: 12,
                      padding: 4,
                    }}>
                      <TouchableOpacity
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          backgroundColor: item.quantity > 1 ? '#FF6B6B' : '#e1e5e9',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        onPress={() => handleQuantityChange(item.id, item.quantity - 1)}
                      >
                        <Ionicons 
                          name="remove" 
                          size={16} 
                          color={item.quantity > 1 ? '#fff' : '#636e72'} 
                        />
                      </TouchableOpacity>
                      
                      <Text style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        color: '#2d3436',
                        marginHorizontal: 16,
                        minWidth: 16,
                        textAlign: 'center',
                      }}>
                        {item.quantity}
                      </Text>
                      
                      <TouchableOpacity
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          backgroundColor: '#FF6B6B',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        onPress={() => handleQuantityChange(item.id, item.quantity + 1)}
                      >
                        <Ionicons name="add" size={16} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
              
              {/* Special Instructions */}
              {item.specialInstructions && (
                <View style={{
                  marginTop: 12,
                  padding: 8,
                  backgroundColor: '#f8f9fa',
                  borderRadius: 8,
                }}>
                  <Text style={{
                    fontSize: 12,
                    color: '#636e72',
                    fontStyle: 'italic',
                  }}>
                    Ghi chú: {item.specialInstructions}
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Order Summary - Fixed Bottom */}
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
        {/* Order Summary */}
        <View style={{ marginBottom: 16 }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ color: '#636e72' }}>Tạm tính</Text>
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
          
          {promoDiscount > 0 && (
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}>
              <Text style={{ color: '#FF6B6B' }}>Giảm giá</Text>
              <Text style={{ color: '#FF6B6B' }}>
                -{promoDiscount.toLocaleString('vi-VN')}đ
              </Text>
            </View>
          )}
          
          <View style={{
            height: 1,
            backgroundColor: '#e1e5e9',
            marginVertical: 8,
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
        
        {/* Checkout Button */}
        <TouchableOpacity
          style={{
            backgroundColor: '#FF6B6B',
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: 'center',
            shadowColor: '#FF6B6B',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={{
            color: '#fff',
            fontSize: 18,
            fontWeight: 'bold',
          }}>
            Thanh toán
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}