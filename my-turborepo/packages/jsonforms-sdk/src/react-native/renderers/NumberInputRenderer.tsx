import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { ControlProps } from '@jsonforms/core';

export const NumberInputRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  schema,
  enabled,
  visible,
}: ControlProps) => {
  if (!visible) {
    return null;
  }

  const handleNumberChange = (text: string) => {
    if (text === '') {
      handleChange(path, undefined);
      return;
    }
    const num = parseFloat(text);
    if (!isNaN(num)) {
      handleChange(path, num);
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
      <TextInput
        style={[styles.input, errors ? styles.inputError : null]}
        value={data !== undefined && data !== null ? String(data) : ''}
        onChangeText={handleNumberChange}
        placeholder={schema.description || ''}
        editable={enabled}
        keyboardType="numeric"
      />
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
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  required: {
    color: '#d32f2f',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#d32f2f',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: 4,
  },
});
