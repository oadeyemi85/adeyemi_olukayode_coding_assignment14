import React from 'react';
import styled from 'styled-components';
import { disabledCss, forwardFilter } from '../shared';
import { FooterProps } from './Footer.types';

const StyledFooter = styled.footer.withConfig({
  shouldForwardProp: forwardFilter,
})<FooterProps>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 24px 32px;
  font-size: 0.9rem;
  background-color: ${(props) => props.backgroundColor || '#0f172a'};
  color: ${(props) => props.color || '#e2e8f0'};

  a {
    color: inherit;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 20px 16px;
  }

  ${(props) => props.disabled && disabledCss}
`;

export const Footer: React.FC<FooterProps> = ({
  text = 'Footer text',
  children,
  disabled = false,
  ...props
}) => (
  <StyledFooter data-testid="footer" disabled={disabled} {...props}>
    <span>{text}</span>
    {children}
  </StyledFooter>
);

export default Footer;
