import React from 'react';
import { Text as RNText } from 'react-native';
import { TextPresets } from '../theme/TextPresets';
import { moderateScale } from '../theme/responsive';

/**
 * @param {string} preset - key from TextPresets
 * @param {object} style - additional styles
 * @param {string} children - text content
 * @param {object} rest - other RN Text props
 */
const CustomText = ({ preset = 'regularTitle', style = {}, children, ...rest }) => {
    const textStyle = TextPresets[preset] || TextPresets.regular;

    return (
        <RNText style={[textStyle, style]} {...rest}>
            {children}
        </RNText>
    );
};

export default CustomText;
