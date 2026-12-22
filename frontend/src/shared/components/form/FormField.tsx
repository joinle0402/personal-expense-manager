import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import FormLabel from '@mui/material/FormLabel';
import FormHelperText from '@mui/material/FormHelperText';

export interface FormFieldProps {
    label: string;
    htmlFor?: string;
    error?: string;
    children: ReactNode;
}

export function FormField({ label, htmlFor, error, children }: FormFieldProps) {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <FormLabel htmlFor={htmlFor} error={!!error} sx={{ fontSize: '0.875rem', fontWeight: 500, color: 'text.primary', mb: 0.75 }}>
                {label}
            </FormLabel>
            {children}
            {error && (
                <FormHelperText error sx={{ mt: 0.5 }}>
                    {error}
                </FormHelperText>
            )}
        </Box>
    );
}
