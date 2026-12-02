import React from 'react';
import styled from 'styled-components';
import { Tag } from '../Tag';
import { disabledCss, forwardFilter } from '../shared';
import { WorkCardProps } from './WorkCard.types';

const Article = styled.article.withConfig({
  shouldForwardProp: forwardFilter,
})<WorkCardProps>`
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background-color: ${(props) => props.backgroundColor || '#ffffff'};
  color: ${(props) => props.color || '#0f172a'};
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);

  ${(props) => props.disabled && disabledCss}
`;

const Image = styled.img`
  display: block;
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 1.3rem;
`;

const Description = styled.p`
  margin: 0;
  line-height: 1.6;
`;

const TechList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const ProjectLink = styled.a`
  margin-top: auto;
  font-weight: 700;
  color: #1d4ed8;
`;

export const WorkCard: React.FC<WorkCardProps> = ({
  title = 'Project title',
  description = 'Project description',
  imageUrl,
  link,
  linkLabel = 'View project',
  techList = [],
  disabled = false,
  ...props
}) => (
  <Article data-testid="work-card" disabled={disabled} {...props}>
    {imageUrl && <Image src={imageUrl} alt={`${title} preview`} />}
    <Body>
      <Title>{title}</Title>
      <Description>{description}</Description>
      {techList.length > 0 && (
        <TechList aria-label={`Technologies used in ${title}`}>
          {techList.map((tech) => (
            <li key={tech}>
              <Tag label={tech} disabled={disabled} />
            </li>
          ))}
        </TechList>
      )}
      {link && (
        <ProjectLink
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${linkLabel}: ${title}`}
          aria-disabled={disabled}
          tabIndex={disabled ? -1 : undefined}
          onClick={(event) => {
            if (disabled) event.preventDefault();
          }}
        >
          {linkLabel}
        </ProjectLink>
      )}
    </Body>
  </Article>
);

export default WorkCard;
