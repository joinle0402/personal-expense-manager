import { FormControl, FormHelperText, FormLabel, ToggleButton, ToggleButtonGroup, type ToggleButtonGroupProps } from '@mui/material';
import type { MouseEvent } from 'react';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';
import type { SelectOption } from '@/shared/components/form/SelectField.tsx';

export type ToggleGroupFieldProps<T extends FieldValues, V extends string = string> = Omit<ToggleButtonGroupProps, 'name' | 'value' | 'onChange' | 'exclusive' | 'children'> & {
    name: Path<T>;
    control: Control<T>;
    options: readonly SelectOption<V>[];
    label?: string;
    disabled?: boolean;
};

export default function ToggleGroupField<T extends FieldValues, V extends string = string>({ name, control, options, label, disabled, ...props }: ToggleGroupFieldProps<T, V>) {
    const { field, fieldState } = useController({ name, control });

    const handleChange = (_event: MouseEvent<HTMLElement>, value: V | null) => {
        if (value === null) return;
        field.onChange(value);
    };

    return (
        <FormControl error={!!fieldState.error} disabled={disabled} fullWidth>
            {label && <FormLabel sx={{ mb: 1 }}>{label}</FormLabel>}
            <ToggleButtonGroup
                {...props}
                size={props.size || 'small'}
                ref={field.ref}
                exclusive
                value={field.value ?? null}
                onChange={handleChange}
                disabled={disabled}
                sx={{ '& .MuiToggleButton-root': { flex: 1 }, ...props.sx }}
            >
                {options.map((option) => (
                    <ToggleButton key={option.value} value={option.value} aria-label={option.label} sx={{ textTransform: 'none' }}>
                        {option.label}
                    </ToggleButton>
                ))}
            </ToggleButtonGroup>
            {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
        </FormControl>
    );
}
