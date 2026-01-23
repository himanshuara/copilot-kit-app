import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ControlProps } from '@jsonforms/core';

export const RadioGroupRenderer = ({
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

  const options = schema.enum || [];
  const optionLabels = (schema as any).enumNames || options.map(String);

  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}
      {options.map((option: any, index: number) => {
        const isSelected = data === option;
        return (
          <TouchableOpacity
            key={index}
            style={styles.radioOption}
            onPress={() => enabled && handleChange(path, option)}
            disabled={!enabled}
          >
            <View style={styles.radioCircle}>
              {isSelected && <View style={styles.radioSelected} />}
            </View>
            <Text style={[styles.radioLabel, !enabled && styles.disabled]}>
              {optionLabels[index]}
            </Text>
          </TouchableOpacity>
        );
      })}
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
    marginBottom: 12,
    color: '#333',
  },
  required: {
    color: '#d32f2f',
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2196F3',
  },
  radioLabel: {
    fontSize: 16,
    color: '#333',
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
