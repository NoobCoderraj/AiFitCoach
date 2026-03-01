import React from 'react';
import { Text as RNText } from 'react-native';
import { TextPresets } from '../../atoms/Text/TextPresets';
import { moderateScale } from '../../../utils/responsive';

const TextAtom = ({
    preset = "",
    style = {},
    title,
    children
}) => {
    const textStyle = TextPresets[preset]
    return (
        <RNText style={[textStyle, style]}>
            {title}
        </RNText>
    )
}

export default TextAtom
