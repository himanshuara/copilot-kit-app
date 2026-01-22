import { ControlElement, RankedTester, rankWith, scopeEndsWith } from '@jsonforms/core';
import { withJsonFormsControlProps } from '@jsonforms/react';
import { TextInputRenderer } from './TextInputRenderer';
import { RadioGroupRenderer } from './RadioGroupRenderer';
import { CheckboxRenderer } from './CheckboxRenderer';
import { SelectRenderer } from './SelectRenderer';
import { NumberInputRenderer } from './NumberInputRenderer';
import { DatePickerRenderer } from './DatePickerRenderer';
import { LabelRenderer } from './LabelRenderer';
import { GroupRenderer } from './GroupRenderer';
import { CategorizationRenderer } from './CategorizationRenderer';

// Text input renderer
export const textInputTester: RankedTester = rankWith(1, scopeEndsWith('text'));
export const TextInputControl = withJsonFormsControlProps(TextInputRenderer);

// Number input renderer
export const numberInputTester: RankedTester = rankWith(1, scopeEndsWith('number'));
export const NumberInputControl = withJsonFormsControlProps(NumberInputRenderer);

// Radio group renderer
export const radioGroupTester: RankedTester = rankWith(2, scopeEndsWith('radio'));
export const RadioGroupControl = withJsonFormsControlProps(RadioGroupRenderer);

// Checkbox renderer
export const checkboxTester: RankedTester = rankWith(2, scopeEndsWith('checkbox'));
export const CheckboxControl = withJsonFormsControlProps(CheckboxRenderer);

// Select renderer
export const selectTester: RankedTester = rankWith(2, scopeEndsWith('select'));
export const SelectControl = withJsonFormsControlProps(SelectRenderer);

// Date picker renderer
export const datePickerTester: RankedTester = rankWith(2, scopeEndsWith('date'));
export const DatePickerControl = withJsonFormsControlProps(DatePickerRenderer);

// Label renderer
export const labelTester: RankedTester = rankWith(1, (uischema) => uischema.type === 'Label');
export const LabelControl = LabelRenderer;

// Group renderer (layout renderer)
export const groupTester: RankedTester = rankWith(1, (uischema) => uischema.type === 'Group');
export const GroupControl = GroupRenderer;

// Categorization renderer (layout renderer)
export const categorizationTester: RankedTester = rankWith(1, (uischema) => uischema.type === 'Categorization');
export const CategorizationControl = CategorizationRenderer;

export const reactNativeRenderers = [
  { tester: textInputTester, renderer: TextInputControl },
  { tester: numberInputTester, renderer: NumberInputControl },
  { tester: radioGroupTester, renderer: RadioGroupControl },
  { tester: checkboxTester, renderer: CheckboxControl },
  { tester: selectTester, renderer: SelectControl },
  { tester: datePickerTester, renderer: DatePickerControl },
  { tester: labelTester, renderer: LabelControl },
  { tester: groupTester, renderer: GroupControl },
  { tester: categorizationTester, renderer: CategorizationControl },
];
