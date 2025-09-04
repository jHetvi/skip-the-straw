import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { SafeAreaProps } from './types';
import { DEFAULT_EDGES, TEST_IDS } from './constants';

const SafeAreaComponent: React.FC<SafeAreaProps> = ({
    children,
    style,
    edges = DEFAULT_EDGES,
    testID = TEST_IDS.SAFE_AREA,
}) => {
    return (
        <SafeAreaView
            style={[styles.container, style]}
            edges={edges}
            testID={testID}
        >
            {children}
        </SafeAreaView>
    );
};

export default SafeAreaComponent;
