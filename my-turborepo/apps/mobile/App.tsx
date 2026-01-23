import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { JsonFormsReactNative } from '@repo/jsonforms-sdk/react-native';

// Example schema
const schema = {
  type: 'object',
  properties: {
    name: {
      type: 'string',
      description: 'Enter your full name',
    },
    email: {
      type: 'string',
      format: 'email',
      description: 'Enter your email address',
    },
    age: {
      type: 'number',
      description: 'Enter your age',
      minimum: 0,
      maximum: 120,
    },
    gender: {
      type: 'string',
      enum: ['male', 'female', 'other'],
      enumNames: ['Male', 'Female', 'Other'],
    },
    newsletter: {
      type: 'boolean',
      description: 'Subscribe to newsletter',
    },
    country: {
      type: 'string',
      enum: ['us', 'uk', 'ca', 'au'],
      enumNames: ['United States', 'United Kingdom', 'Canada', 'Australia'],
    },
    birthDate: {
      type: 'string',
      format: 'date',
      description: 'Select your birth date',
    },
  },
  required: ['name', 'email'],
};

const uischema = {
  type: 'Group',
  label: 'Personal Information',
  elements: [
    {
      type: 'Control',
      scope: '#/properties/name',
    },
    {
      type: 'Control',
      scope: '#/properties/email',
    },
    {
      type: 'Control',
      scope: '#/properties/age',
    },
    {
      type: 'Control',
      scope: '#/properties/gender',
      options: {
        format: 'radio',
      },
    },
    {
      type: 'Control',
      scope: '#/properties/newsletter',
    },
    {
      type: 'Control',
      scope: '#/properties/country',
    },
    {
      type: 'Control',
      scope: '#/properties/birthDate',
    },
  ],
};

function App(): React.JSX.Element {
  const [formData, setFormData] = useState({});

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.header}>
          <Text style={styles.title}>JSONForms Example</Text>
          <Text style={styles.subtitle}>React Native Demo</Text>
        </View>
        <View style={styles.formContainer}>
          <JsonFormsReactNative
            schema={schema}
            uischema={uischema}
            data={formData}
            onChange={(data) => {
              setFormData(data);
              console.log('Form data:', data);
            }}
          />
        </View>
        <View style={styles.dataContainer}>
          <Text style={styles.dataTitle}>Form Data:</Text>
          <Text style={styles.dataText}>
            {JSON.stringify(formData, null, 2)}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dataContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dataTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  dataText: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'monospace',
  },
});

export default App;
