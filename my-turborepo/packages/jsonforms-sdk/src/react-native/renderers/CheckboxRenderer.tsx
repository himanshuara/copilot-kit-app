import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ControlProps } from '@jsonforms/core';

export const CheckboxRenderer = ({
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

  const isChecked = Boolean(data);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => enabled && handleChange(path, !isChecked)}
        disabled={!enabled}
      >
        <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
          {isChecked && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.label, !enabled && styles.disabled]}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      </TouchableOpacity>
      {errors && (
        <Text style={styles.errorText}>{errors}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#2196F3',
    borderRadius: 4,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#2196F3',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  required: {
    color: '#d32f2f',
  },
  disabled: {
    opacity: 0.5,
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: 4,
  },
});
