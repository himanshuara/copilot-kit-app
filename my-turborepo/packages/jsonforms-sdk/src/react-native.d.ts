// Type declarations for react-native
// This file provides type stubs for react-native when building
// The actual types come from @types/react-native when installed

declare module 'react-native' {
  export const Platform: {
    OS: 'ios' | 'android' | 'web' | 'windows' | 'macos';
    Version: number | string;
    select<T>(specifics: { [platform: string]: T }): T;
  };
  
  export const View: any;
  export const Text: any;
  export const TextInput: any;
  export const TouchableOpacity: any;
  export const ScrollView: any;
  export const StyleSheet: {
    create<T extends Record<string, any>>(styles: T): T;
  };
  export const Modal: any;
  export const FlatList: any;
}

declare module '@react-native-community/datetimepicker' {
  const DateTimePicker: any;
  export default DateTimePicker;
}
