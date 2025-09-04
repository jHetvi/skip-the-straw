export const SIZE_OZ_MAPPING = {
    small: 8,
    medium: 16,
    large: 24,
}

export const getOzBySize = (sizeName: string): number => {
    const normalizedName = sizeName.toLowerCase() as keyof typeof SIZE_OZ_MAPPING;
    return SIZE_OZ_MAPPING[normalizedName] || SIZE_OZ_MAPPING[sizeName as keyof typeof SIZE_OZ_MAPPING] || 16; 
};

export const AVAILABLE_SIZES = ['small', 'medium', 'large']

export type SizeName = typeof AVAILABLE_SIZES[number];
