import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { SizeSelectorProps } from './types';
import { getOzBySize } from '../../../../shared/constants/beverages';

const SizeSelector: React.FC<SizeSelectorProps> = ({
    sizes,
    selectedSize,
    onSelectSize,
    testID = 'sizeSelector',
}) => {
    return (
        <View style={styles.sizeContainer} testID={testID}>
            {sizes.map(size => (
                <TouchableOpacity
                    key={size.name}
                    style={[
                        styles.sizeButton,
                        selectedSize.name === size.name && styles.selectedSizeButton
                    ]}
                    onPress={() => onSelectSize(size)}
                    accessibilityLabel={`${size.name} size, ${getOzBySize(size.name)} ounces, $${size.price.toFixed(2)}`}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selectedSize.name === size.name }}
                    testID={`sizeButton-${size.name}`}
                >
                    <Text
                        style={[
                            styles.sizeButtonText,
                            selectedSize.name === size.name && styles.selectedSizeButtonText
                        ]}
                    >
                        {size.name} ({getOzBySize(size.name)} oz)
                    </Text>
                    <Text
                        style={[
                            styles.sizePrice,
                            selectedSize.name === size.name && styles.selectedSizeButtonText
                        ]}
                    >
                        ${size.price.toFixed(2)}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

export default SizeSelector;
