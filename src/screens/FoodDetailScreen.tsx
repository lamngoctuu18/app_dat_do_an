import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { addToCart } from '../store/cartSlice';
import { FoodItem, CartItem } from '../types';

type FoodDetailScreenRouteProp = RouteProp<RootStackParamList, 'FoodDetail'>;
type FoodDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'FoodDetail'>;

const { width, height } = Dimensions.get('window');

// Mock food data - in real app, this would come from props or API
const getFoodById = (id: string): FoodItem => ({
  id: id,
  name: 'Pizza Margherita Đặc Biệt',
  description: 'Pizza truyền thống Italia với sốt cà chua tươi, phô mai mozzarella cao cấp, lá húng quế tươi và dầu olive extra virgin. Được nướng trong lò gạch với nhiệt độ cao để tạo nên lớp vỏ giòn rụm bên ngoài và mềm mịn bên trong.',
  price: 199000,
  image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
  category: 'Pizza',
  rating: 4.5,
  preparationTime: 20,
  available: true,
});

const sizes = [
  { id: 'small', name: 'Nhỏ (20cm)', priceMultiplier: 1 },
  { id: 'medium', name: 'Vừa (25cm)', priceMultiplier: 1.3 },
  { id: 'large', name: 'Lớn (30cm)', priceMultiplier: 1.6 },
];

const toppings = [
  { id: 'pepperoni', name: 'Pepperoni', price: 25000 },
  { id: 'mushroom', name: 'Nấm', price: 15000 },
  { id: 'olives', name: 'Ô liu', price: 20000 },
  { id: 'cheese', name: 'Phô mai thêm', price: 30000 },
  { id: 'bacon', name: 'Thịt xông khói', price: 35000 },
];

export default function FoodDetailScreen() {
  const route = useRoute<FoodDetailScreenRouteProp>();
  const navigation = useNavigation<FoodDetailScreenNavigationProp>();
  const dispatch = useDispatch();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  const foodItem = getFoodById(route.params.foodId);

  const calculateTotalPrice = () => {
    const basePrice = foodItem.price * selectedSize.priceMultiplier;
    const toppingsPrice = selectedToppings.reduce((sum, toppingId) => {
      const topping = toppings.find(t => t.id === toppingId);
      return sum + (topping?.price || 0);
    }, 0);
    return (basePrice + toppingsPrice) * quantity;
  };

  const handleToppingToggle = (toppingId: string) => {
    setSelectedToppings(prev => 
      prev.includes(toppingId)
        ? prev.filter(id => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: `${foodItem.id}-${selectedSize.id}-${Date.now()}`,
      foodItem: {
        ...foodItem,
        price: calculateTotalPrice() / quantity, // Unit price with customizations
      },
      quantity,
      selectedSize: selectedSize.name,
      selectedToppings: selectedToppings.map(id => 
        toppings.find(t => t.id === id)?.name || ''
      ).filter(Boolean),
      specialInstructions: specialInstructions || undefined,
    };

    dispatch(addToCart(cartItem));
    
    Alert.alert(
      'Thành công!',
      'Món ăn đã được thêm vào giỏ hàng',
      [
        { text: 'Tiếp tục mua', style: 'cancel' },
        { text: 'Xem giỏ hàng', onPress: () => navigation.navigate('MainTabs', { screen: 'Cart' } as any) },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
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
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#2d3436" />
        </TouchableOpacity>
        <Text style={{
          fontSize: 18,
          fontWeight: 'bold',
          color: '#2d3436',
        }}>
          Chi tiết món ăn
        </Text>
        <TouchableOpacity>
          <Ionicons name="heart-outline" size={24} color="#2d3436" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Food Image */}
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: foodItem.image }}
            style={{
              width: width,
              height: 300,
            }}
            resizeMode="cover"
          />
          <View style={{
            position: 'absolute',
            bottom: 16,
            right: 16,
            backgroundColor: 'rgba(0,0,0,0.7)',
            borderRadius: 20,
            paddingHorizontal: 12,
            paddingVertical: 6,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <Ionicons name="star" size={16} color="#FFD93D" />
            <Text style={{
              color: '#fff',
              marginLeft: 4,
              fontWeight: 'bold',
            }}>
              {foodItem.rating}
            </Text>
          </View>
        </View>

        <View style={{ padding: 16 }}>
          {/* Food Info */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#2d3436',
              marginBottom: 8,
            }}>
              {foodItem.name}
            </Text>
            
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginRight: 20,
              }}>
                <Ionicons name="time-outline" size={16} color="#636e72" />
                <Text style={{
                  marginLeft: 4,
                  color: '#636e72',
                }}>
                  {foodItem.preparationTime} phút
                </Text>
              </View>
              
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Ionicons name="restaurant-outline" size={16} color="#636e72" />
                <Text style={{
                  marginLeft: 4,
                  color: '#636e72',
                }}>
                  {foodItem.category}
                </Text>
              </View>
            </View>

            <Text style={{
              fontSize: 16,
              color: '#636e72',
              lineHeight: 24,
            }}>
              {foodItem.description}
            </Text>
          </View>

          {/* Size Selection */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
              marginBottom: 12,
            }}>
              Chọn kích thước
            </Text>
            
            {sizes.map((size) => (
              <TouchableOpacity
                key={size.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 12,
                  marginBottom: 8,
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: selectedSize.id === size.id ? '#FF6B6B' : '#e1e5e9',
                  backgroundColor: selectedSize.id === size.id ? '#fff5f5' : '#fff',
                }}
                onPress={() => setSelectedSize(size)}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: selectedSize.id === size.id ? '#FF6B6B' : '#e1e5e9',
                    backgroundColor: selectedSize.id === size.id ? '#FF6B6B' : 'transparent',
                    marginRight: 12,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {selectedSize.id === size.id && (
                      <View style={{
                        width: 8,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: '#fff',
                      }} />
                    )}
                  </View>
                  <Text style={{
                    fontSize: 16,
                    color: selectedSize.id === size.id ? '#FF6B6B' : '#2d3436',
                    fontWeight: selectedSize.id === size.id ? 'bold' : 'normal',
                  }}>
                    {size.name}
                  </Text>
                </View>
                
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: selectedSize.id === size.id ? '#FF6B6B' : '#2d3436',
                }}>
                  +{((foodItem.price * size.priceMultiplier) - foodItem.price).toLocaleString('vi-VN')}đ
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Toppings */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
              marginBottom: 12,
            }}>
              Topping thêm (tùy chọn)
            </Text>
            
            {toppings.map((topping) => (
              <TouchableOpacity
                key={topping.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 12,
                  marginBottom: 8,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: selectedToppings.includes(topping.id) ? '#FF6B6B' : '#e1e5e9',
                  backgroundColor: selectedToppings.includes(topping.id) ? '#fff5f5' : '#fff',
                }}
                onPress={() => handleToppingToggle(topping.id)}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    borderWidth: 2,
                    borderColor: selectedToppings.includes(topping.id) ? '#FF6B6B' : '#e1e5e9',
                    backgroundColor: selectedToppings.includes(topping.id) ? '#FF6B6B' : 'transparent',
                    marginRight: 12,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {selectedToppings.includes(topping.id) && (
                      <Ionicons name="checkmark" size={12} color="#fff" />
                    )}
                  </View>
                  <Text style={{
                    fontSize: 16,
                    color: selectedToppings.includes(topping.id) ? '#FF6B6B' : '#2d3436',
                  }}>
                    {topping.name}
                  </Text>
                </View>
                
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: selectedToppings.includes(topping.id) ? '#FF6B6B' : '#2d3436',
                }}>
                  +{topping.price.toLocaleString('vi-VN')}đ
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Quantity Selector */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#2d3436',
            }}>
              Số lượng
            </Text>
            
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#f8f9fa',
              borderRadius: 12,
              padding: 4,
            }}>
              <TouchableOpacity
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  backgroundColor: quantity > 1 ? '#FF6B6B' : '#e1e5e9',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => quantity > 1 && setQuantity(quantity - 1)}
                disabled={quantity <= 1}
              >
                <Ionicons 
                  name="remove" 
                  size={20} 
                  color={quantity > 1 ? '#fff' : '#636e72'} 
                />
              </TouchableOpacity>
              
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#2d3436',
                marginHorizontal: 20,
                minWidth: 20,
                textAlign: 'center',
              }}>
                {quantity}
              </Text>
              
              <TouchableOpacity
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  backgroundColor: '#FF6B6B',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Fixed Section */}
      <View style={{
        padding: 16,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e1e5e9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 16,
            color: '#636e72',
          }}>
            Tổng cộng:
          </Text>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#FF6B6B',
          }}>
            {calculateTotalPrice().toLocaleString('vi-VN')}đ
          </Text>
        </View>
        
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
          onPress={handleAddToCart}
        >
          <Text style={{
            color: '#fff',
            fontSize: 18,
            fontWeight: 'bold',
          }}>
            Thêm vào giỏ hàng
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}