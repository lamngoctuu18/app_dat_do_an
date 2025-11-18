import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, FlatList, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootState } from '../store';
import { RootStackParamList } from '../navigation/AppNavigator';
import { FoodItem, Category } from '../types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface BannerItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

const { width } = Dimensions.get('window');

// Mock data
const categories: Category[] = [
  { id: '1', name: 'Pizza', icon: '🍕' },
  { id: '2', name: 'Burger', icon: '🍔' },
  { id: '3', name: 'Sushi', icon: '🍣' },
  { id: '4', name: 'Noodles', icon: '🍜' },
  { id: '5', name: 'Dessert', icon: '🍰' },
  { id: '6', name: 'Drinks', icon: '🥤' },
];

const foodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Pizza Margherita',
    description: 'Pizza truyền thống với phô mai mozzarella và cà chua tươi',
    price: 199000,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300',
    category: 'Pizza',
    rating: 4.5,
    preparationTime: 20,
    available: true,
  },
  {
    id: '2',
    name: 'Burger Bò Phô Mai',
    description: 'Burger bò nướng với phô mai cheddar và rau xanh',
    price: 159000,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300',
    category: 'Burger',
    rating: 4.7,
    preparationTime: 15,
    available: true,
  },
  {
    id: '3',
    name: 'Sushi Combo',
    description: 'Combo 12 miếng sushi tươi ngon với wasabi và gừng',
    price: 299000,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300',
    category: 'Sushi',
    rating: 4.8,
    preparationTime: 25,
    available: true,
  },
  {
    id: '4',
    name: 'Mì Ramen Nhật',
    description: 'Mì ramen truyền thống với thịt heo và trứng lòng đào',
    price: 179000,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300',
    category: 'Noodles',
    rating: 4.6,
    preparationTime: 18,
    available: true,
  },
  {
    id: '5',
    name: 'Tiramisu',
    description: 'Bánh tiramisu Italia với cà phê espresso thơm lừng',
    price: 89000,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300',
    category: 'Dessert',
    rating: 4.4,
    preparationTime: 5,
    available: true,
  },
  {
    id: '6',
    name: 'Trà Sữa Trân Châu',
    description: 'Trà sữa Đài Loan với trân châu đen thơm ngon',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=300',
    category: 'Drinks',
    rating: 4.3,
    preparationTime: 8,
    available: true,
  },
];

const banners: BannerItem[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    title: 'Giảm 30%',
    subtitle: 'Cho đơn hàng đầu tiên',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
    title: 'Miễn phí ship',
    subtitle: 'Đơn từ 200k',
  },
];

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentBanner, setCurrentBanner] = useState(0);

  const navigation = useNavigation<HomeScreenNavigationProp>();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const user = useSelector((state: RootState) => state.auth.user);

  const filteredFoodItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderFoodItem = ({ item }: { item: FoodItem }) => (
    <TouchableOpacity
      style={{
        width: (width - 48) / 2,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        marginHorizontal: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
      }}
      onPress={() => navigation.navigate('FoodDetail', { foodId: item.id })}
    >
      <Image
        source={{ uri: item.image }}
        style={{
          width: '100%',
          height: 120,
          borderRadius: 12,
          marginBottom: 8,
        }}
        resizeMode="cover"
      />
      
      <Text style={{
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2d3436',
        marginBottom: 4,
      }} numberOfLines={2}>
        {item.name}
      </Text>
      
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
      }}>
        <Ionicons name="star" size={14} color="#FFD93D" />
        <Text style={{
          marginLeft: 4,
          color: '#636e72',
          fontSize: 12,
        }}>
          {item.rating}
        </Text>
        <Ionicons name="time-outline" size={14} color="#636e72" style={{ marginLeft: 8 }} />
        <Text style={{
          marginLeft: 4,
          color: '#636e72',
          fontSize: 12,
        }}>
          {item.preparationTime}p
        </Text>
      </View>
      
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
          {item.price.toLocaleString('vi-VN')}đ
        </Text>
        
        <TouchableOpacity
          style={{
            backgroundColor: '#FF6B6B',
            borderRadius: 8,
            padding: 6,
          }}
          onPress={() => navigation.navigate('FoodDetail', { foodId: item.id })}
        >
          <Ionicons name="add" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderBanner = ({ item, index }: { item: BannerItem, index: number }) => (
    <View style={{
      width: width - 32,
      height: 160,
      marginHorizontal: 8,
      borderRadius: 16,
      overflow: 'hidden',
    }}>
      <Image
        source={{ uri: item.image }}
        style={{
          width: '100%',
          height: '100%',
        }}
        resizeMode="cover"
      />
      <View style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 16,
      }}>
        <Text style={{
          color: '#fff',
          fontSize: 20,
          fontWeight: 'bold',
          marginBottom: 4,
        }}>
          {item.title}
        </Text>
        <Text style={{
          color: '#fff',
          fontSize: 14,
          opacity: 0.9,
        }}>
          {item.subtitle}
        </Text>
      </View>
    </View>
  );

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
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity style={{ marginRight: 12 }}>
            <Ionicons name="menu" size={24} color="#2d3436" />
          </TouchableOpacity>
          <View>
            <Text style={{ color: '#636e72', fontSize: 12 }}>
              Xin chào,
            </Text>
            <Text style={{ color: '#2d3436', fontSize: 16, fontWeight: 'bold' }}>
              {user?.name || 'User'}
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{
            color: '#FF6B6B',
            fontSize: 18,
            fontWeight: 'bold',
            marginRight: 12,
          }}>
            FoodieExpress
          </Text>
          <TouchableOpacity
            style={{ position: 'relative' }}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Cart' } as any)}
          >
            <Ionicons name="bag-outline" size={24} color="#2d3436" />
            {cartItemCount > 0 && (
              <View style={{
                position: 'absolute',
                top: -6,
                right: -6,
                backgroundColor: '#FF6B6B',
                borderRadius: 10,
                width: 20,
                height: 20,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Text style={{
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 'bold',
                }}>
                  {cartItemCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#fff',
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 12,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: 2,
          }}>
            <Ionicons name="search" size={20} color="#636e72" />
            <TextInput
              style={{
                marginLeft: 12,
                flex: 1,
                fontSize: 16,
                color: '#2d3436',
              }}
              placeholder="Tìm kiếm món ăn..."
              placeholderTextColor="#636e72"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        {/* Categories */}
        <View style={{ marginBottom: 16 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 16,
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: !selectedCategory ? '#FF6B6B' : '#fff',
                borderRadius: 20,
                paddingHorizontal: 16,
                paddingVertical: 8,
                marginRight: 12,
                borderWidth: 1,
                borderColor: '#FF6B6B',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2,
              }}
              onPress={() => setSelectedCategory(null)}
            >
              <Text style={{
                color: !selectedCategory ? '#fff' : '#FF6B6B',
                fontWeight: 'bold',
              }}>
                Tất cả
              </Text>
            </TouchableOpacity>
            
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={{
                  backgroundColor: selectedCategory === category.name ? '#FF6B6B' : '#fff',
                  borderRadius: 20,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  marginRight: 12,
                  borderWidth: 1,
                  borderColor: '#FF6B6B',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.1,
                  shadowRadius: 2,
                  elevation: 2,
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: 80,
                }}
                onPress={() => setSelectedCategory(
                  selectedCategory === category.name ? null : category.name
                )}
              >
                <Text style={{ fontSize: 20, marginBottom: 4 }}>
                  {category.icon}
                </Text>
                <Text style={{
                  color: selectedCategory === category.name ? '#fff' : '#FF6B6B',
                  fontWeight: 'bold',
                  fontSize: 12,
                }}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Banners */}
        <View style={{ marginBottom: 20 }}>
          <FlatList
            data={banners}
            renderItem={renderBanner}
            keyExtractor={(item: BannerItem) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 8,
            }}
            snapToInterval={width - 16}
            decelerationRate="fast"
          />
        </View>

        {/* Food Items */}
        <View style={{ paddingHorizontal: 16 }}>
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: '#2d3436',
            marginBottom: 16,
          }}>
            {selectedCategory ? `${selectedCategory}` : 'Món ăn phổ biến'}
          </Text>
          
          <FlatList
            data={filteredFoodItems}
            renderItem={renderFoodItem}
            keyExtractor={(item: FoodItem) => item.id}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            columnWrapperStyle={{
              justifyContent: 'space-between',
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}