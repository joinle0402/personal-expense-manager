import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';
import FormControlLabel, { type FormControlLabelProps } from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { Fragment } from 'react';
import FormHelperText from '@mui/material/FormHelperText';

export type SwitchFieldProps<T extends FieldValues> = Omit<FormControlLabelProps, 'name' | 'control' | 'checked' | 'onChange' | 'label'> & {
    name: Path<T>;
    control: Control<T>;
    label: string;
    disabled: boolean;
};

export default function SwitchField<T extends FieldValues>({ control, name, label, disabled, ...props }: SwitchFieldProps<T>) {
    const { field, fieldState } = useController({ control, name });
    return (
        <Fragment>
            <FormControlLabel
                {...props}
                aria-orientation={'vertical'}
                label={label}
                control={<Switch name={field.name} checked={!!field.value} onChange={(_, checked) => field.onChange(checked)} onBlur={field.onBlur} />}
            />
            {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
        </Fragment>
    );
}
