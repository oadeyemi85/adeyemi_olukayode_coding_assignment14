import React from 'react';
import styled from 'styled-components';
import { disabledCss, forwardFilter } from '../shared';
import { SectionProps } from './Section.types';

const StyledSection = styled.section.withConfig({
  shouldForwardProp: forwardFilter,
})<SectionProps>`
  box-sizing: border-box;
  width: 100%;
  padding: 32px;
  border-radius: 12px;
  background-color: ${(props) => props.backgroundColor || '#ffffff'};
  color: ${(props) => props.color || '#0f172a'};
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);

  @media (max-width: 600px) {
    padding: 20px 16px;
  }

  ${(props) => props.disabled && disabledCss}
`;

const Heading = styled.h2`
  margin: 0 0 4px 0;
  font-size: 1.75rem;

  @media (max-width: 600px) {
    font-size: 1.4rem;
  }
`;

const Subtitle = styled.p`
  margin: 0 0 20px 0;
  opacity: 0.75;
`;

export const Section: React.FC<SectionProps> = ({
  title = 'Section title',
  subtitle,
  children,
  id,
  disabled = false,
  ...props
}) => {
  const headingId = `${id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-heading`;
  return (
    <StyledSection
      id={id}
      aria-labelledby={headingId}
      data-testid="section"
      disabled={disabled}
      {...props}
    >
      <Heading id={headingId}>{title}</Heading>
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
      {children}
    </StyledSection>
  );
};

export default Section;
