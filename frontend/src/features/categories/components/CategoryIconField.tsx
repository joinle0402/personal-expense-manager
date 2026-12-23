import { type Control, useController } from 'react-hook-form';
import type { CategoryFormValues } from '@/features/categories/schemas/category.schema.ts';
import { FormField } from '@/shared/components/form/FormField.tsx';
import { type ChangeEvent, type ChangeEventHandler, type MouseEvent, type MouseEventHandler, useMemo, useState } from 'react';
import { CategoryIconGlyph } from '@/features/categories/components/CategoryIconGlyph.tsx';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import { CATEGORY_ICON_NAMES, type CategoryIconName } from '@/features/categories/constants/category-icons.ts';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import Pagination from '@mui/material/Pagination';

export interface CategoryIconFieldProps {
    control: Control<CategoryFormValues>;
    disabled?: boolean;
}

export function CategoryIconField({ control, disabled }: CategoryIconFieldProps) {
    const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null);
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(1);
    const { field, fieldState } = useController({ control, name: 'icon' });

    const filteredIconNames: CategoryIconName[] = useMemo(() => {
        const normalizedKeyword = keyword.trim().toLowerCase();
        return CATEGORY_ICON_NAMES.filter((name: CategoryIconName) => name.includes(normalizedKeyword));
    }, [keyword]);
    const pageCount: number = Math.max(1, Math.ceil(filteredIconNames.length / 36));
    const pageNames: CategoryIconName[] = filteredIconNames.slice((page - 1) * 36, page * 36);

    const handleOpenPopoverCategoryIcon: MouseEventHandler<HTMLButtonElement> = (event: MouseEvent<HTMLElement>) => {
        setAnchorElement(event.currentTarget);
    };

    const handleClosePopoverCategoryIcon = () => {
        setAnchorElement(null);
        setKeyword('');
        setPage(1);
    };

    const handleTextFieldKeywordChanged: ChangeEventHandler<HTMLInputElement> = (event: ChangeEvent<HTMLInputElement>) => {
        setKeyword(event.target.value);
        setPage(1);
    };

    const handleButtonCategoryNameIconClicked = (name: CategoryIconName) => {
        field.onChange(name);
        handleClosePopoverCategoryIcon();
    };

    return (
        <FormField label="Biểu tượng" error={fieldState.error?.message} disabled={disabled}>
            <Button variant="outlined" onClick={handleOpenPopoverCategoryIcon} startIcon={<CategoryIconGlyph name={field.value} size={18} />} disabled={disabled}>
                Chọn biểu tượng
            </Button>
            <Popover
                open={Boolean(anchorElement)}
                onClose={handleClosePopoverCategoryIcon}
                anchorEl={anchorElement}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            >
                <Box sx={{ p: 2, width: 340 }}>
                    <TextField
                        fullWidth
                        autoFocus
                        size="small"
                        placeholder="Tìm tên icon, ví dụ: coffee"
                        value={keyword}
                        onChange={handleTextFieldKeywordChanged}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon />
                                    </InputAdornment>
                                ),
                            },
                        }}
                        sx={{ mb: 1 }}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                        {filteredIconNames.length} biểu tượng
                    </Typography>

                    {pageNames.length === 0 ? (
                        <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                            Không tìm thấy biểu tượng phù hợp
                        </Typography>
                    ) : (
                        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1 }}>
                            {pageNames.map((name: CategoryIconName) => {
                                const isSelected = name === field.value;
                                return (
                                    <ButtonBase
                                        key={name}
                                        title={name}
                                        onClick={() => handleButtonCategoryNameIconClicked(name)}
                                        sx={{
                                            height: 44,
                                            borderRadius: 2,
                                            border: 1,
                                            borderColor: isSelected ? 'primary.main' : 'divider',
                                            color: isSelected ? 'primary.main' : 'text.secondary',
                                            bgcolor: isSelected ? 'action.selected' : 'transparent',
                                        }}
                                    >
                                        <CategoryIconGlyph name={name} />
                                    </ButtonBase>
                                );
                            })}
                        </Box>
                    )}

                    {pageCount > 1 && (
                        <Pagination
                            size="small"
                            count={pageCount}
                            page={page}
                            onChange={(_event: ChangeEvent<unknown>, value: number) => setPage(value)}
                            sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}
                        />
                    )}
                </Box>
            </Popover>
        </FormField>
    );
}
