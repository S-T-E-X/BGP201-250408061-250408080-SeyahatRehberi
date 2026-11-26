import TextField from './TextField';
import type { DateFieldProps } from './DateField';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Web önizlemesinde yerel tarih seçici olmadığı için metin alanı kullanılır */
export default function DateField({ label, value, onChange }: DateFieldProps) {
  return (
    <TextField
      label={`${label} (YYYY-AA-GG)`}
      defaultValue={value}
      onChangeText={(text) => {
        if (ISO_DATE.test(text)) onChange(text);
      }}
    />
  );
}
