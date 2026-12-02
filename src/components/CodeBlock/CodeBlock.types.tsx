import { StyleProps } from '../shared';

export interface CodeBlockProps extends StyleProps {
  /** The code or terminal commands to show */
  code?: string;
  /** Caption shown above the code, for example a file name */
  title?: string;
}
