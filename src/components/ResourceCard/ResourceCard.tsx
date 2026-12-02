import React from 'react';
import styled from 'styled-components';
import { disabledCss, forwardFilter } from '../shared';
import { ResourceCardProps } from './ResourceCard.types';

const Article = styled.article.withConfig({
  shouldForwardProp: forwardFilter,
})<ResourceCardProps>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  padding: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background-color: ${(props) => props.backgroundColor || '#ffffff'};
  color: ${(props) => props.color || '#0f172a'};

  ${(props) => props.disabled && disabledCss}
`;

const Heading = styled.h3`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 1.15rem;
`;

const Icon = styled.span`
  font-size: 1.6rem;
`;

const Summary = styled.p`
  margin: 0;
  line-height: 1.6;
`;

const ResourceLink = styled.a`
  margin-top: auto;
  font-weight: 700;
  color: #1d4ed8;
`;

export const ResourceCard: React.FC<ResourceCardProps> = ({
  title = 'Resource title',
  icon = '📘',
  summary = 'Resource summary',
  link,
  disabled = false,
  ...props
}) => (
  <Article data-testid="resource-card" disabled={disabled} {...props}>
    <Heading>
      <Icon aria-hidden="true">{icon}</Icon>
      {title}
    </Heading>
    <Summary>{summary}</Summary>
    {link && (
      <ResourceLink
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title}`}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        onClick={(event) => {
          if (disabled) event.preventDefault();
        }}
      >
        Open resource
      </ResourceLink>
    )}
  </Article>
);

export default ResourceCard;
