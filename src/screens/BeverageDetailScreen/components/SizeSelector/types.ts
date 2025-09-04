import { BeverageSize } from '../../types';

export interface SizeSelectorProps {
    sizes: BeverageSize[];
    selectedSize: BeverageSize;
    onSelectSize: (size: BeverageSize) => void;
    testID?: string;
}
