import { useState } from 'react';
import { View, Text, TouchableOpacity, Platform, StyleSheet } from 'react-native';
import type { ControlProps } from '@jsonforms/core';
import type { ComponentType } from 'react';

// DateTimePicker is optional - app needs to install @react-native-community/datetimepicker
// Lazy load to avoid webpack resolution errors in web builds
type DateTimePickerComponent = ComponentType<{
  value: Date;
  mode: 'date' | 'time' | 'datetime';
  display: 'default' | 'spinner' | 'clock' | 'calendar';
  onChange: (event: unknown, selectedDate?: Date) => void;
  disabled?: boolean;
}>;

const getDateTimePicker = (): DateTimePickerComponent | null => {
  try {
    // Check if we're in a React Native environment
    if (typeof Platform === 'undefined' || Platform.OS === 'web') {
      return null;
    }
    // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires
    // @ts-expect-error - require is available in Node.js/React Native runtime
    return require('@react-native-community/datetimepicker')?.default || null;
  } catch {
    return null;
  }
};

export const DatePickerRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  enabled,
  visible,
}: ControlProps) => {
  if (!visible) {
    return null;
  }

  const [showPicker, setShowPicker] = useState(false);
  const date = data ? new Date(data) : new Date();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString();
  };

  const handleDateChange = (event: unknown, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    if (selectedDate) {
      handleChange(path, selectedDate.toISOString());
    }
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}
      <TouchableOpacity
        style={[styles.dateButton, errors ? styles.dateButtonError : null, !enabled && styles.disabled]}
        onPress={() => enabled && setShowPicker(true)}
        disabled={!enabled}
      >
        <Text style={[styles.dateButtonText, !enabled && styles.disabledText]}>
          {data ? formatDate(new Date(data)) : 'Select date'}
        </Text>
      </TouchableOpacity>
      {errors && (
        <Text style={styles.errorText}>{errors}</Text>
      )}
      {showPicker && (() => {
        const DateTimePicker = getDateTimePicker();
        if (!DateTimePicker) {
          return (
            <Text style={styles.errorText}>
              Please install @react-native-community/datetimepicker for date picker support
            </Text>
          );
        }
        return (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateChange}
            disabled={!enabled}
          />
        );
      })()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  required: {
    color: '#d32f2f',
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    backgroundColor: '#fff',
  },
  dateButtonError: {
    borderColor: '#d32f2f',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
  },
  disabled: {
    opacity: 0.5,
    backgroundColor: '#f5f5f5',
  },
  disabledText: {
    color: '#999',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: 4,
  },
});
