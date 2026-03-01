import { moderateScale, verticalScale } from '../utils/responsive';

/* Utility exports (VERY IMPORTANT) */
export const ms = (size, factor = 0.5) => moderateScale(size, factor);
export const vs = size => verticalScale(size);

export const Metrics = {
  /* ================= Spacing (8pt system) ================= */
  space0: ms(0),
  space4: ms(4),
  space8: ms(8),
  space12: ms(12),
  space16: ms(16),
  space20: ms(20),
  space24: ms(24),
  space32: ms(32),
  space40: ms(40),
  space48: ms(48),
  space64: ms(64),

  /* ================= Font sizes ================= */
  font10: ms(10, 0.3),
  font12: ms(12, 0.3),
  font14: ms(14, 0.4),
  font16: ms(16, 0.4),
  font18: ms(18, 0.4),
  font20: ms(20, 0.4),
  font24: ms(24, 0.4),
  font28: ms(28, 0.4),
  font32: ms(32, 0.4),

  /* ================= Width tokens (COMMON only) ================= */
  width24: ms(24),
  width32: ms(32),
  width40: ms(40),
  width48: ms(48),
  width56: ms(56),
  width64: ms(64),
  width80: ms(80),
  width120: ms(120),
  width160: ms(160),
  width200: ms(200),
  width240: ms(240),
  width320: ms(320),

  /* ================= Height tokens ================= */
  height32: vs(32),
  height40: vs(40),
  height44: vs(44),
  height48: vs(48),
  height56: vs(56),
  height64: vs(64),
  height72: vs(72),
    height80: vs(80),

    height120: vs(120),


  /* Semantic heights */
  buttonHeight: vs(48),
  inputHeight: vs(44),
  headerHeight: vs(56),
  bottomTabHeight: vs(56),

  /* ================= Square sizes ================= */
  icon12: ms(12),
  icon16: ms(16),
  icon20: ms(20),
  icon24: ms(24),
  icon32: ms(32),
  icon40: ms(40),
  icon48: ms(48),

  avatar32: ms(32),
  avatar40: ms(40),
  avatar48: ms(48),
  avatar64: ms(64),
  avatar80: ms(80),

  /* ================= Radius ================= */
  radius4: ms(4),
  radius8: ms(8),
  radius12: ms(12),
  radius16: ms(16),
  radius24: ms(24),
  radius32: ms(32),
};
