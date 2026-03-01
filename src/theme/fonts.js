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
export const FONT_EXTRA_BOLD = 'Inter_24pt-ExtraBold';





export const fontTypes = {
    regular: { fontFamily: FONT_REGULAR },
    extraBold: { fontFamily: FONT_EXTRA_BOLD },
    semiBold: { fontFamily: FONT_SEMIBOLD }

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
    extraBold30Text: { ...fontTypes.extraBold, ...scaleFont(30) },
    regularTitle17: { ...fontTypes.regular, ...scaleFont(17), letterSpacing: 0 },
    semiBoldBtn: { ...fontTypes.semiBold, ...scaleFont(17), letterSpacing: 0 },
    regularTitle13: { ...fontTypes.regular, ...scaleFont(13), letterSpacing: 0 },



}