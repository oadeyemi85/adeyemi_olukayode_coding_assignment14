/** Props shared by the portfolio components so they behave like the rest of the library. */
export interface StyleProps {
  /** Background colour */
  backgroundColor?: string;
  /** Text colour */
  color?: string;
  /** Controls disabled state (greyed out, not-allowed cursor) */
  disabled?: boolean;
}

/** Do not forward styling-only props to the DOM element. */
export const forwardFilter = (prop: string): boolean =>
  !['backgroundColor', 'color', 'disabled'].includes(prop);

/** Same disabled look as the original components: grey, muted text, not-allowed cursor. */
export const disabledCss = `
  background-color: #cccccc !important;
  color: #666666 !important;
  border-color: #aaaaaa !important;
  cursor: not-allowed !important;
  box-shadow: none;

  * {
    color: #666666 !important;
    cursor: not-allowed !important;
  }
`;
