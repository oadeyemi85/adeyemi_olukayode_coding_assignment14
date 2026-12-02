import { StyleProps } from '../shared';

export interface ResourceCardProps extends StyleProps {
  /** Resource title */
  title?: string;
  /** Icon or emoji shown next to the title */
  icon?: string;
  /** One or two sentences about why the resource is useful */
  summary?: string;
  /** Link to the resource */
  link?: string;
}
