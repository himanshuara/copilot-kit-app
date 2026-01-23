import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GroupElement, LayoutProps } from '@jsonforms/core';
import { withJsonFormsLayoutProps } from '@jsonforms/react';
import { JsonForms } from '@jsonforms/react';
import { reactNativeRenderers } from './index';

const GroupRendererComponent = ({
  uischema,
  schema,
  path,
  enabled,
  visible,
  renderers = reactNativeRenderers,
}: LayoutProps) => {
  if (!visible) {
    return null;
  }

  const groupElement = uischema as GroupElement;

  return (
    <View style={styles.container}>
      {groupElement.label && (
        <Text style={styles.groupLabel}>{groupElement.label}</Text>
      )}
      <View style={styles.groupContent}>
        {groupElement.elements?.map((element, index) => (
          <JsonForms
            key={index}
            schema={schema}
            uischema={element}
            path={path}
            enabled={enabled}
            visible={visible}
            renderers={renderers}
          />
        ))}
      </View>
    </View>
  );
};

export const GroupRenderer = withJsonFormsLayoutProps(GroupRendererComponent);

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  groupLabel: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: '#333',
  },
  groupContent: {
    paddingLeft: 8,
  },
});
