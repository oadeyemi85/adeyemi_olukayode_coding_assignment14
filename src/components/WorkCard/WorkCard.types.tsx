import { StyleProps } from '../shared';

export interface WorkCardProps extends StyleProps {
  /** Project title */
  title?: string;
  /** Short project description */
  description?: string;
  /** Project image */
  imageUrl?: string;
  /** Link to the project (for example its GitHub repository) */
  link?: string;
  /** Text of the link */
  linkLabel?: string;
  /** Technologies used */
  techList?: string[];
}
