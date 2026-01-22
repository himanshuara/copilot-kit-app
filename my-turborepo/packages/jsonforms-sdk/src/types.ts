import { JsonSchema, UISchemaElement } from '@jsonforms/core';

export interface JsonFormsProps {
  schema: JsonSchema;
  uischema?: UISchemaElement;
  data: any;
  onChange?: (data: any) => void;
  readonly?: boolean;
}

export interface RendererProps {
  path: string;
  schema: JsonSchema;
  uischema?: UISchemaElement;
  enabled?: boolean;
  visible?: boolean;
  id?: string;
}
