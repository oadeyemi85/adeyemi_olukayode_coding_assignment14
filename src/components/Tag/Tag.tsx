import React from 'react';
import styled from 'styled-components';
import { disabledCss, forwardFilter } from '../shared';
import { TagProps } from './Tag.types';

const StyledTag = styled.span.withConfig({
  shouldForwardProp: forwardFilter,
})<TagProps>`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.4;
  background-color: ${(props) => props.backgroundColor || '#e0e7ff'};
  color: ${(props) => props.color || '#3730a3'};

  ${(props) => props.disabled && disabledCss}
`;

export const Tag: React.FC<TagProps> = ({ label = 'Tag', disabled = false, ...props }) => (
  <StyledTag disabled={disabled} {...props}>
    {label}
  </StyledTag>
);

export default Tag;
