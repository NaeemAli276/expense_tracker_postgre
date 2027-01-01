import {
    ArrowLeft,
    Eye,
    EyeOff,
    Check,
    Settings,
    Search,
    X,
    Server,
    LogOut,
    ChevronRight,
    User,
    Trash,
    Wallet,
    Home,
    SquareText,
    ChartColumnBig, 
    Hamburger,
    CarFront,
    ShoppingCart,
    Gamepad2,
    ClipboardList,
    Banknote,
    Ghost,
    Plus,
    BanknoteX
} from 'lucide-react-native';
import type { LucideProps } from 'lucide-react-native';


const iconMap = {
    ArrowLeft,
    Eye,
    EyeOff,
    Check,
    Settings,
    Search,
    X,
    Server,
    LogOut,
    ChevronRight,
    User,
    Trash,
    Wallet,
    Home,
    SquareText,
    ChartColumnBig,
    Hamburger,
    CarFront,
    ShoppingCart,
    Gamepad2,
    ClipboardList,
    Banknote,
    Ghost,
    Plus,
    BanknoteX
} as const;

type IconName = keyof typeof iconMap;

interface DynamicIconProps extends LucideProps {
    name: IconName;
}

const DynamicIcon = ({ name, ...props }: DynamicIconProps) => {
    const IconComponent = iconMap[name];

    if (!IconComponent) {
        if (__DEV__) {
            console.warn(`Icon "${name}" is not in the iconMap.`);
        }
        return null;
    }

        return <IconComponent {...props} />;
    };

export default DynamicIcon;