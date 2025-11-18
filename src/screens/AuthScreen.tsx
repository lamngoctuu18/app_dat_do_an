import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { loginSuccess } from '../store/authSlice';
import { User } from '../types';

type AuthScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Auth'>;

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const dispatch = useDispatch();
  const navigation = useNavigation<AuthScreenNavigationProp>();

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email không được để trống';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!password.trim()) {
      newErrors.password = 'Mật khẩu không được để trống';
    } else if (password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    if (!isLogin) {
      if (!name.trim()) {
        newErrors.name = 'Tên không được để trống';
      }
      if (!phone.trim()) {
        newErrors.phone = 'Số điện thoại không được để trống';
      } else if (!/^\d{10,11}$/.test(phone)) {
        newErrors.phone = 'Số điện thoại không hợp lệ';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    // Simulate login/register
    // Demo credentials: Email: demo@foodie.com | Password: 123456
    const user: User = {
      id: '1',
      name: isLogin ? 'User Demo' : name,
      email: email,
      phone: phone,
    };

    dispatch(loginSuccess(user));
    // Navigation will happen automatically based on auth state
  };

  const handleSocialLogin = (provider: string) => {
    Alert.alert('Thông báo', `Đăng nhập với ${provider} sẽ được phát triển trong phiên bản tiếp theo!`);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['#FF6B6B', '#FFD93D']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
          <View style={{ flex: 1, justifyContent: 'center', minHeight: 600 }}>
            {/* Header */}
            <View style={{ alignItems: 'center', marginBottom: 40 }}>
              <View style={{
                width: 80,
                height: 80,
                backgroundColor: '#fff',
                borderRadius: 40,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                elevation: 5,
              }}>
                <Text style={{ fontSize: 32 }}>🍕</Text>
              </View>
              <Text style={{
                color: '#fff',
                fontSize: 28,
                fontWeight: 'bold',
                marginBottom: 8
              }}>
                {isLogin ? 'Đăng nhập' : 'Đăng ký'}
              </Text>
              <Text style={{
                color: '#fff',
                fontSize: 16,
                opacity: 0.9
              }}>
                {isLogin ? 'Chào mừng bạn trở lại!' : 'Tham gia cùng chúng tôi!'}
              </Text>
              {isLogin && (
                <Text style={{
                  color: '#fff',
                  fontSize: 12,
                  opacity: 0.8,
                  marginTop: 8,
                  textAlign: 'center'
                }}>
                  Demo: demo@foodie.com / 123456
                </Text>
              )}
            </View>

            {/* Form */}
            <View style={{
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 5,
            }}>
              {!isLogin && (
                <>
                  <View style={{ marginBottom: 16 }}>
                    <TextInput
                      style={{
                        borderWidth: 1,
                        borderColor: errors.name ? '#FF6B6B' : '#e1e5e9',
                        borderRadius: 12,
                        paddingHorizontal: 16,
                        paddingVertical: 12,
                        fontSize: 16,
                        backgroundColor: '#f8f9fa'
                      }}
                      placeholder="Họ và tên"
                      value={name}
                      onChangeText={setName}
                      placeholderTextColor="#6c757d"
                    />
                    {errors.name && (
                      <Text style={{ color: '#FF6B6B', fontSize: 12, marginTop: 4 }}>
                        {errors.name}
                      </Text>
                    )}
                  </View>

                  <View style={{ marginBottom: 16 }}>
                    <TextInput
                      style={{
                        borderWidth: 1,
                        borderColor: errors.phone ? '#FF6B6B' : '#e1e5e9',
                        borderRadius: 12,
                        paddingHorizontal: 16,
                        paddingVertical: 12,
                        fontSize: 16,
                        backgroundColor: '#f8f9fa'
                      }}
                      placeholder="Số điện thoại"
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      placeholderTextColor="#6c757d"
                    />
                    {errors.phone && (
                      <Text style={{ color: '#FF6B6B', fontSize: 12, marginTop: 4 }}>
                        {errors.phone}
                      </Text>
                    )}
                  </View>
                </>
              )}

              <View style={{ marginBottom: 16 }}>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: errors.email ? '#FF6B6B' : '#e1e5e9',
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    fontSize: 16,
                    backgroundColor: '#f8f9fa'
                  }}
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor="#6c757d"
                />
                {errors.email && (
                  <Text style={{ color: '#FF6B6B', fontSize: 12, marginTop: 4 }}>
                    {errors.email}
                  </Text>
                )}
              </View>

              <View style={{ marginBottom: 20 }}>
                <View style={{ position: 'relative' }}>
                  <TextInput
                    style={{
                      borderWidth: 1,
                      borderColor: errors.password ? '#FF6B6B' : '#e1e5e9',
                      borderRadius: 12,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      paddingRight: 50,
                      fontSize: 16,
                      backgroundColor: '#f8f9fa'
                    }}
                    placeholder="Mật khẩu"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    placeholderTextColor="#6c757d"
                  />
                  <TouchableOpacity
                    style={{
                      position: 'absolute',
                      right: 16,
                      top: 12,
                      padding: 4
                    }}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={20}
                      color="#6c757d"
                    />
                  </TouchableOpacity>
                </View>
                {errors.password && (
                  <Text style={{ color: '#FF6B6B', fontSize: 12, marginTop: 4 }}>
                    {errors.password}
                  </Text>
                )}
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                style={{
                  backgroundColor: '#FF6B6B',
                  borderRadius: 12,
                  paddingVertical: 16,
                  alignItems: 'center',
                  marginBottom: 16,
                  shadowColor: '#FF6B6B',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
                  elevation: 5,
                }}
                onPress={handleSubmit}
              >
                <Text style={{
                  color: '#fff',
                  fontSize: 16,
                  fontWeight: 'bold'
                }}>
                  {isLogin ? 'Đăng nhập' : 'Đăng ký'}
                </Text>
              </TouchableOpacity>

              {/* Toggle Login/Register */}
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  marginBottom: 20
                }}
                onPress={() => {
                  setIsLogin(!isLogin);
                  setErrors({});
                }}
              >
                <Text style={{ color: '#6c757d' }}>
                  {isLogin ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
                  <Text style={{ color: '#FF6B6B', fontWeight: 'bold' }}>
                    {isLogin ? 'Đăng ký ngay' : 'Đăng nhập'}
                  </Text>
                </Text>
              </TouchableOpacity>

              {/* Social Login */}
              <View style={{ marginBottom: 10 }}>
                <Text style={{
                  textAlign: 'center',
                  color: '#6c757d',
                  marginBottom: 16
                }}>
                  Hoặc đăng nhập với
                </Text>

                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around'
                }}>
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      borderWidth: 1,
                      borderColor: '#e1e5e9',
                      borderRadius: 12,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      flex: 0.45
                    }}
                    onPress={() => handleSocialLogin('Google')}
                  >
                    <Ionicons name="logo-google" size={20} color="#DB4437" />
                    <Text style={{
                      marginLeft: 8,
                      color: '#495057'
                    }}>
                      Google
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      borderWidth: 1,
                      borderColor: '#e1e5e9',
                      borderRadius: 12,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      flex: 0.45
                    }}
                    onPress={() => handleSocialLogin('Facebook')}
                  >
                    <Ionicons name="logo-facebook" size={20} color="#4267B2" />
                    <Text style={{
                      marginLeft: 8,
                      color: '#495057'
                    }}>
                      Facebook
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Forgot Password */}
              {isLogin && (
                <TouchableOpacity
                  style={{ alignItems: 'center' }}
                  onPress={() => Alert.alert('Thông báo', 'Tính năng quên mật khẩu sẽ được phát triển trong phiên bản tiếp theo!')}
                >
                  <Text style={{
                    color: '#FF6B6B',
                    fontSize: 14
                  }}>
                    Quên mật khẩu?
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}