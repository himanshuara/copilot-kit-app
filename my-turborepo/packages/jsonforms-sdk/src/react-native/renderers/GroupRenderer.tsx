import { LayoutProps, UISchemaElement } from '@jsonforms/core';
import { JsonForms, withJsonFormsLayoutProps } from '@jsonforms/react';
import { StyleSheet, Text, View } from 'react-native';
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

  const groupElement = uischema as UISchemaElement & { elements?: UISchemaElement[]; label?: string };

  return (
    <View style={styles.container}>
      {groupElement.label && (
        <Text style={styles.groupLabel}>{groupElement.label}</Text>
      )}
      <View style={styles.groupContent}>
        {groupElement.elements?.map((element: UISchemaElement, index: number) => (
          <JsonForms
            key={index}
            schema={schema}
            uischema={element}
            data={{}}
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
