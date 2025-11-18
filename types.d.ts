/// <reference types="nativewind/types" />

import 'react-native';

declare module 'react-native' {
  interface ViewProps {
    className?: string;
  }
  interface TextProps {
    className?: string;
  }
  interface TouchableOpacityProps {
    className?: string;
  }
  interface ScrollViewProps {
    className?: string;
  }
  interface ImageProps {
    className?: string;
  }
  interface TextInputProps {
    className?: string;
  }
  interface FlatListProps<ItemT> {
    className?: string;
  }
}

declare module 'react-native-gesture-handler' {
  interface GestureHandlerRootViewProps {
    className?: string;
  }
}

declare module 'expo-linear-gradient' {
  export { LinearGradient } from 'expo-linear-gradient';
}