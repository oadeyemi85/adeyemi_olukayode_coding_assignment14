import { MouseEvent } from 'react';
import { StyleProps } from '../shared';

export interface NavLinkItem {
  label: string;
  href: string;
  /** Opens as a normal link (full page load), for example the Storybook site */
  external?: boolean;
}

export interface NavBarProps extends StyleProps {
  /** Name shown on the left */
  brand?: string;
  /** Navigation links */
  links?: NavLinkItem[];
  /** The href of the current page (highlighted) */
  activeHref?: string;
  /** Called with the href when an internal link is clicked (use it for client-side routing) */
  onNavigate?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
}
