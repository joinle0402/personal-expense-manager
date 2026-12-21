import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';
import type { TextFieldProps } from '@mui/material/TextField';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';

export interface SelectOption<V extends string = string> {
    value: V;
    label: string;
}

export type SelectFieldProps<T extends FieldValues, V extends string = string> = Omit<TextFieldProps, 'name' | 'defaultValue' | 'select' | 'children'> & {
    name: Path<T>;
    control: Control<T>;
    options: readonly SelectOption<V>[];
};

export default function SelectField<T extends FieldValues, V extends string = string>({ control, name, options, ...props }: SelectFieldProps<T, V>) {
    const { field, fieldState } = useController({ control, name });
    return (
        <TextField size={props.size || 'small'} {...props} {...field} inputRef={field.ref} error={!!fieldState.error} helperText={fieldState.error?.message} select>
            {options.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                    {item.label}
                </MenuItem>
            ))}
        </TextField>
    );
}
