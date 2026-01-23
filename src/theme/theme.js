import { moderateScale, verticalScale } from '../utils/responsive';

export const Metrics = {
  /* Spacing */
  space2: moderateScale(2),
  space4: moderateScale(4),
  space8: moderateScale(8),
  space12: moderateScale(12),
  space16: moderateScale(16),
  space20: moderateScale(20),
  space24: moderateScale(24),
  space32: moderateScale(32),

  /* Font sizes */
  font10: moderateScale(10, 0.3),
  font12: moderateScale(12, 0.3),
  font14: moderateScale(14, 0.4),
  font16: moderateScale(16, 0.4),
  font18: moderateScale(18, 0.4),
  font20: moderateScale(20, 0.4),
  font24: moderateScale(24, 0.4),

  /* Heights */
  buttonHeight: verticalScale(48),
  inputHeight: verticalScale(44),
  headerHeight: verticalScale(56),

  /* Radius */
  radius4: moderateScale(4),
  radius8: moderateScale(8),
  radius12: moderateScale(12),
  radius16: moderateScale(16),
};
