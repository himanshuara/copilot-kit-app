'use client';

import {
    materialCells,
    materialRenderers,
} from '@jsonforms/material-renderers';
import { JsonForms } from '@jsonforms/react';
import React from 'react';
import { JsonFormsProps } from '../types';

// Default renderers for web
const defaultRenderers = [
  ...materialRenderers,
];

// Default cells for web
const defaultCells = [
  ...materialCells,
];

export const JsonFormsWeb: React.FC<JsonFormsProps> = ({
  schema,
  uischema,
  data,
  onChange,
  readonly = false,
}) => {
  const handleChange = React.useCallback(
    ({ data: newData }: { data: any }) => {
      if (onChange) {
        onChange(newData);
      }
    },
    [onChange]
  );

  return (
    <JsonForms
      schema={schema}
      uischema={uischema}
      data={data}
      renderers={defaultRenderers}
      cells={defaultCells}
      readonly={readonly}
      onChange={handleChange}
    />
  );
};

export default JsonFormsWeb;
