import React from 'react';
import { TouchableOpacity, Animated, View, GestureResponderEvent } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../../../../../res';
import { FilterBadgeProps } from '../../../SearchBar/types';
import { styles } from './styles';

const FilterBadge: React.FC<FilterBadgeProps> = ({
    label,
    isActive,
    onPress,
    onRemove,
    type,
    count,
    testID,
}) => {
    const badgeStyle = [
        styles.badge,
        isActive && styles.activeBadge,
        type === 'price' && styles.priceBadge,
    ];

    const textStyle = [
        styles.badgeText,
        isActive && styles.activeBadgeText,
    ];

    const handleRemove = (event: GestureResponderEvent) => {
        event.stopPropagation();
        onRemove?.();
    };

    return (
        <TouchableOpacity
            style={badgeStyle}
            onPress={onPress}
            testID={testID}
            activeOpacity={0.7}
        >
            <View style={styles.badgeContent}>
                <Animated.Text style={textStyle}>
                    {label}
                    {count !== undefined && count > 0 && ` (${count})`}
                </Animated.Text>
                {isActive && onRemove && (
                    <TouchableOpacity
                        style={styles.removeButton}
                        onPress={handleRemove}
                        testID={`${testID}_remove`}
                        hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
                    >
                        <Ionicons name="close" size={14} color={COLORS.white} />
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    );
};

export default FilterBadge;