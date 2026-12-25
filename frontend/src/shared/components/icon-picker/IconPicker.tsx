import { LUCIDE_ICON_NAMES, type LucideIconName } from '@/shared/icons/lucide-icons.ts';
import { type ChangeEvent, Fragment, type MouseEvent, useMemo, useState } from 'react';
import { LucideIconGlyph } from '@/shared/icons/LucideIconGlyph.tsx';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import Pagination from '@mui/material/Pagination';

const PAGE_SIZE = 48;

export interface IconPickerProps {
    value: LucideIconName | null;
    onChange: (name: LucideIconName) => void;
    disabled?: boolean;
}

export function IconPicker({ value, onChange, disabled = false }: IconPickerProps) {
    const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null);
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(1);

    const filteredNames = useMemo(() => {
        const normalized = keyword.trim().toLowerCase().replace(/\s+/g, '-');
        return normalized ? LUCIDE_ICON_NAMES.filter((name: LucideIconName) => name.includes(normalized)) : LUCIDE_ICON_NAMES;
    }, [keyword]);
    const pageCount: number = Math.max(1, Math.ceil(filteredNames.length / PAGE_SIZE));
    const visibleNames: LucideIconName[] = filteredNames.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleClosePopover = () => {
        setAnchorElement(null);
        setKeyword('');
        setPage(1);
    };

    const handleInputSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
        setKeyword(event.target.value);
        setPage(1);
    };

    const handleSelectIconClick = (iconName: LucideIconName) => {
        onChange(iconName);
        handleClosePopover();
    };

    return (
        <Fragment>
            <Button
                variant="outlined"
                disabled={disabled}
                onClick={(event: MouseEvent<HTMLButtonElement>) => setAnchorElement(event.currentTarget)}
                startIcon={value ? <LucideIconGlyph name={value} size={18} /> : undefined}
                sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
            >
                {value ?? 'Chọn biểu tượng'}
            </Button>
            <Popover
                open={Boolean(anchorElement)}
                anchorEl={anchorElement}
                onClose={handleClosePopover}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            >
                <Box sx={{ p: 2, width: 360 }}>
                    <TextField
                        fullWidth
                        autoFocus
                        size="small"
                        placeholder="Tìm icon, ví dụ: wallet"
                        value={keyword}
                        onChange={handleInputSearchChange}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon fontSize="small" />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', my: 1 }}>
                        {filteredNames.length} biểu tượng
                    </Typography>

                    {visibleNames.length === 0 ? (
                        <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                            Không tìm thấy biểu tượng phù hợp
                        </Typography>
                    ) : (
                        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 0.75 }}>
                            {visibleNames.map((iconName: LucideIconName) => {
                                const isSelected = value === iconName;
                                return (
                                    <ButtonBase
                                        key={iconName}
                                        title={iconName}
                                        aria-label={iconName}
                                        onClick={() => handleSelectIconClick(iconName)}
                                        sx={{
                                            height: 36,
                                            borderRadius: 1.5,
                                            border: 1,
                                            borderColor: isSelected ? 'primary.main' : 'divider',
                                            color: isSelected ? 'primary.main' : 'text.secondary',
                                            bgcolor: isSelected ? 'action.selected' : 'transparent',
                                        }}
                                    >
                                        <LucideIconGlyph name={iconName} size={18} />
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
                            onChange={(_event: unknown, pageNumber: number) => setPage(pageNumber)}
                            sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}
                        />
                    )}
                </Box>
            </Popover>
        </Fragment>
    );
}
