import React from 'react';
import styled from 'styled-components';
import { disabledCss, forwardFilter } from '../shared';
import { CodeBlockProps } from './CodeBlock.types';

const Figure = styled.figure.withConfig({
  shouldForwardProp: forwardFilter,
})<CodeBlockProps>`
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
  background-color: ${(props) => props.backgroundColor || '#0f172a'};
  color: ${(props) => props.color || '#e2e8f0'};

  ${(props) => props.disabled && disabledCss}
`;

const Caption = styled.figcaption`
  padding: 8px 16px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background-color: rgba(255, 255, 255, 0.08);
`;

const Pre = styled.pre`
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  font-family: 'Cascadia Code', Consolas, 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;

  @media (max-width: 600px) {
    font-size: 0.8rem;
    padding: 12px;
  }
`;

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code = 'npm install',
  title,
  disabled = false,
  ...props
}) => (
  <Figure data-testid="code-block" disabled={disabled} {...props}>
    {title && <Caption>{title}</Caption>}
    <Pre>
      <code>{code}</code>
    </Pre>
  </Figure>
);

export default CodeBlock;
