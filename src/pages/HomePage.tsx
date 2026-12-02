import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { HeroImage } from '../components/HeroImage';
import { Section } from '../components/Section';
import { Table } from '../components/Table';
import { TableCell } from '../components/TableCell';
import { TableRow } from '../components/TableRow';
import { Text } from '../components/Text';
import { githubUrl, profile } from '../data/portfolio';
import { Grid, PageStack } from './layout';

const explore = [
  {
    title: 'Work',
    content: 'Projects from my coursework with the technologies used.',
    to: '/work',
  },
  { title: 'Skills', content: 'Languages, frameworks and tools I work with.', to: '/skills' },
  { title: 'Resources', content: 'Documentation and guides I rely on.', to: '/resources' },
  {
    title: 'Developer Setup',
    content: 'My VS Code, terminal and font configuration.',
    to: '/setup',
  },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageStack>
      <HeroImage
        src={profile.heroImage}
        title={profile.name}
        subtitle={profile.tagline}
        height="360px"
      />

      <Section id="about" title="About me" subtitle="Basic information">
        <div style={{ marginBottom: 16 }}>
          <Text text={profile.bio} />
        </div>
        <Table>
          <tbody>
            {profile.facts.map((fact) => (
              <TableRow key={fact.label}>
                <TableCell isHeader>{fact.label}</TableCell>
                <TableCell>
                  {fact.label === 'GitHub' ? (
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                      {fact.value}
                    </a>
                  ) : fact.label === 'Email' ? (
                    <a href={`mailto:${fact.value}`}>{fact.value}</a>
                  ) : (
                    fact.value
                  )}
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </Section>

      <Section id="explore" title="Explore the portfolio" subtitle="Jump to a page">
        <Grid>
          {explore.map((item) => (
            <Card key={item.to} title={item.title} content={item.content}>
              <div style={{ marginTop: 16 }}>
                <Button text={`Go to ${item.title}`} onClick={() => navigate(item.to)} />
              </div>
            </Card>
          ))}
        </Grid>
      </Section>
    </PageStack>
  );
};

export default HomePage;
