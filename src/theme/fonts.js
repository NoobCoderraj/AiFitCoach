import { moderateScale } from '../utils/responsive';


export const FONT_LIGHT = 'Inter_18pt-Light';
export const FONT_LIGHT_ITALIC = 'Inter_18pt-LightItalic';
export const FONT_REGULAR = 'Inter_18pt-Regular';
export const FONT_BOLD = 'Inter_28pt-Bold';
export const FONT_BOLD_ITALIC = 'Inter_28pt-BoldItalic';
export const FONT_MEDIUM = 'Inter_18pt-Medium';
export const FONT_MEDIUM_ITALIC = 'Inter_18pt-MediumItalic';
export const FONT_SEMIBOLD_ITALIC = 'Inter_18pt-SemiBoldItalic';
export const FONT_SEMIBOLD = 'Inter_18pt-SemiBold';



export const fontTypes = {
    regular: { fontFamily: FONT_REGULAR },

};


export const scaleFont = (size, height = 1.4) => {
    const result = moderateScale(size);
    return {
        fontSize: result,
        lineHeight: result * height,
    };
};

export const defaultTexts = {
    regularTitle: { ...fontTypes.regular, ...scaleFont(28), letterSpacing: 0 },

}