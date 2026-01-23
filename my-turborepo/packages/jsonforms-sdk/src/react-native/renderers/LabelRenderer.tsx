import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LabelElement } from '@jsonforms/core';

export interface LabelRendererProps {
  uischema: LabelElement;
  path: string;
}

export const LabelRenderer: React.FC<LabelRendererProps> = ({ uischema, path }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{uischema.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    marginTop: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
