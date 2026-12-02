import { ReactNode } from 'react';
import { StyleProps } from '../shared';

export interface SectionProps extends StyleProps {
  /** Section heading */
  title?: string;
  /** Short line under the heading */
  subtitle?: string;
  /** Section content */
  children?: ReactNode;
  /** id used for in-page links and the accessible name */
  id?: string;
}
