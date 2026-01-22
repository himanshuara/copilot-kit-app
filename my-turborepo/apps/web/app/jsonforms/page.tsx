'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import styles from './page.module.css';

// Dynamically import JsonFormsWeb with SSR disabled to avoid hydration mismatches
// JSONForms generates non-deterministic IDs that differ between server and client
const JsonFormsWeb = dynamic(
  () => import('@repo/jsonforms-sdk').then((mod) => mod.JsonFormsWeb),
  {
    ssr: false,
    loading: () => (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        Loading form...
      </div>
    ),
  }
);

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
    bio: {
      type: 'string',
      description: 'Tell us about yourself',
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
      scope: '#/properties/bio',
      options: {
        multi: true,
      },
    },
  ],
};

export default function JsonFormsPage() {
  const [formData, setFormData] = useState({});

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>JSONForms SDK Demo</h1>
        <p className={styles.subtitle}>Web Example with Material UI Renderers</p>
      </div>
      
      <div className={styles.content}>
        <div className={styles.formSection}>
          <h2 className={styles.sectionTitle}>Form</h2>
          <div className={styles.formContainer}>
            <JsonFormsWeb
              schema={schema}
              uischema={uischema}
              data={formData}
              onChange={(data) => {
                setFormData(data);
                console.log('Form data:', data);
              }}
            />
          </div>
        </div>
        
        <div className={styles.dataSection}>
          <h2 className={styles.sectionTitle}>Form Data (JSON)</h2>
          <pre className={styles.jsonOutput}>
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
