import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';

export const MENU_ITEMS = [
    { key: 'overview', path: '/dashboard', label: 'Tổng quan', icon: DashboardOutlinedIcon },
    { key: 'categories', path: '/categories', label: 'Danh mục thu chi', icon: CategoryOutlinedIcon },
    { key: 'account-types', path: '/account-types', label: 'Loại tài khoản', icon: AccountBalanceOutlinedIcon },
    { key: 'transactions', path: '/transactions', label: 'Giao dịch', icon: ReceiptLongOutlinedIcon },
    { key: 'budget', path: '/budget', label: 'Ngân sách', icon: AccountBalanceWalletOutlinedIcon },
    { key: 'goals', path: '/goals', label: 'Mục tiêu tiết kiệm', icon: FlagOutlinedIcon },
    { key: 'reports', path: '/reports', label: 'Báo cáo', icon: BarChartOutlinedIcon },
];
