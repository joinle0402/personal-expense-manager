import { type Control, useController } from 'react-hook-form';
import type { CategoryFormValues } from '@/features/categories/schemas/category.schema.ts';
import { useId, useRef } from 'react';
import { FormField } from '@/shared/components/form/FormField.tsx';
import { CATEGORY_COLOR_OPTIONS } from '@/features/categories/constants/category-colors.ts';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import ButtonBase from '@mui/material/ButtonBase';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';

interface CategoryColorFieldProps {
    control: Control<CategoryFormValues>;
    disabled?: boolean;
}

export function CategoryColorField({ control, disabled }: CategoryColorFieldProps) {
    const labelId = useId();
    const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const { field, fieldState } = useController({ name: 'color', control });
    const selectedIndex = CATEGORY_COLOR_OPTIONS.findIndex((option) => option.value === field.value);
    const focusableIndex = selectedIndex >= 0 ? selectedIndex : 0;

    return (
        <FormField label="Màu danh mục" labelId={labelId} error={fieldState.error?.message} disabled={disabled}>
            <Box role="radiogroup" aria-label="Chọn màu danh mục" sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', justifyItems: 'center', gap: 1.25 }}>
                {CATEGORY_COLOR_OPTIONS.map((option, index) => {
                    const isSelected = index === selectedIndex;

                    return (
                        <Tooltip key={option.value} title={option.label}>
                            {/* Bọc span để Tooltip không gắn trực tiếp vào nút bị disabled */}
                            <Box component="span" sx={{ display: 'inline-flex' }}>
                                <ButtonBase
                                    ref={(element: HTMLButtonElement | null) => {
                                        buttonRefs.current[index] = element;
                                    }}
                                    role="radio"
                                    aria-checked={isSelected}
                                    aria-label={option.label}
                                    tabIndex={index === focusableIndex ? 0 : -1}
                                    disabled={disabled}
                                    onClick={() => field.onChange(option.value)}
                                    sx={(theme) => ({
                                        width: 36,
                                        height: 36,
                                        borderRadius: '50%',
                                        bgcolor: option.value,
                                        color: theme.palette.getContrastText(option.value),
                                        boxShadow: isSelected ? `0 0 0 2px ${theme.palette.background.paper}, 0 0 0 4px ${option.value}` : 'none',
                                        transition: theme.transitions.create(['transform', 'box-shadow'], {
                                            duration: theme.transitions.duration.shortest,
                                        }),
                                        '&:hover:not(.Mui-disabled)': {
                                            transform: 'scale(1.08)',
                                        },
                                        '&.Mui-disabled': {
                                            opacity: 0.4,
                                        },
                                    })}
                                >
                                    {isSelected && <CheckRoundedIcon sx={{ fontSize: 18 }} />}
                                </ButtonBase>
                            </Box>
                        </Tooltip>
                    );
                })}
            </Box>
        </FormField>
    );
}
