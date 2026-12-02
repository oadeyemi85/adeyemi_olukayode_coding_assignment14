import { ReactNode } from 'react';
import { StyleProps } from '../shared';

export interface FooterProps extends StyleProps {
  /** Footer text, for example a copyright line */
  text?: string;
  /** Optional extra content such as links */
  children?: ReactNode;
}
