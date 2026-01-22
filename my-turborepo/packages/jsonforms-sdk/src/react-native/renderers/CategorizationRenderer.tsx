import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { CategorizationElement, LayoutProps } from '@jsonforms/core';
import { withJsonFormsLayoutProps } from '@jsonforms/react';
import { JsonForms } from '@jsonforms/react';
import { reactNativeRenderers } from './index';

const CategorizationRendererComponent = ({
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

  const [activeCategory, setActiveCategory] = useState(0);
  const categorizationElement = uischema as CategorizationElement;

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabContainer}
        contentContainerStyle={styles.tabContent}
      >
        {categorizationElement.elements?.map((category, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.tab,
              activeCategory === index && styles.tabActive,
            ]}
            onPress={() => setActiveCategory(index)}
          >
            <Text
              style={[
                styles.tabText,
                activeCategory === index && styles.tabTextActive,
              ]}
            >
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.content}>
        {categorizationElement.elements?.[activeCategory] && (
          <JsonForms
            schema={schema}
            uischema={categorizationElement.elements[activeCategory]}
            path={path}
            enabled={enabled}
            visible={visible}
            renderers={renderers}
          />
        )}
      </View>
    </View>
  );
};

export const CategorizationRenderer = withJsonFormsLayoutProps(CategorizationRendererComponent);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 16,
  },
  tabContent: {
    paddingHorizontal: 8,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#2196F3',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  tabTextActive: {
    color: '#2196F3',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
});
