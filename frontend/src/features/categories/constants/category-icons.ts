import { dynamicIconImports } from 'lucide-react/dynamic';

// Tên icon lucide dạng kebab-case, ví dụ 'shopping-cart'. Cũng là key của dynamicIconImports.
export type CategoryIconName = keyof typeof dynamicIconImports;

// Toàn bộ tên icon dùng cho picker. Object.keys chỉ trả về chuỗi, không tải icon nào.
export const CATEGORY_ICON_NAMES = Object.keys(dynamicIconImports) as CategoryIconName[];

// Tên mặc định, cần kiểm tra tồn tại trong phiên bản lucide bạn cài.
export const DEFAULT_CATEGORY_ICON: CategoryIconName = 'shapes';

export function isCategoryIconName(value: string): value is CategoryIconName {
    return Object.hasOwn(dynamicIconImports, value);
}

export function resolveCategoryIcon(value: string | null | undefined): CategoryIconName {
    return value && isCategoryIconName(value) ? value : DEFAULT_CATEGORY_ICON;
}
