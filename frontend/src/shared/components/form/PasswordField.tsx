import { useId, useState } from 'react';
import { IconButton, InputAdornment, TextField, type TextFieldProps } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';
import { FormField } from '@/shared/components/form/FormField.tsx';

export type PasswordFieldProps<T extends FieldValues> = Omit<TextFieldProps, 'name' | 'defaultValue' | 'type' | 'label' | 'helperText'> & {
    name: Path<T>;
    control: Control<T>;
    label: string;
};

export default function PasswordField<T extends FieldValues>({ name, control, label, ...props }: PasswordFieldProps<T>) {
    const id = useId();
    const [visibility, setVisibility] = useState(false);
    const { field, fieldState } = useController({ name, control });

    const togglePasswordVisibility = () => setVisibility((visibility) => !visibility);

    return (
        <FormField label={label} htmlFor={id} error={fieldState.error?.message}>
            <TextField
                size={props.size || 'small'}
                {...props}
                {...field}
                id={id}
                inputRef={field.ref}
                type={visibility ? 'text' : 'password'}
                error={!!fieldState.error}
                slotProps={{
                    ...props.slotProps,
                    input: {
                        ...props.slotProps?.input,
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton
                                    onClick={togglePasswordVisibility}
                                    color={!!fieldState.error ? 'error' : 'default'}
                                    edge="end"
                                    aria-label={visibility ? 'Hide password' : 'Show password'}
                                    onMouseDown={(event) => event.preventDefault()}
                                >
                                    {visibility ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    },
                }}
            />
        </FormField>
    );
}
