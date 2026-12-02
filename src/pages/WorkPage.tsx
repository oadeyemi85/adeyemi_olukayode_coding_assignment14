import React, { ChangeEvent, useMemo, useState } from 'react';
import { Dropdown } from '../components/Dropdown';
import { Label } from '../components/Label';
import { Section } from '../components/Section';
import { Text } from '../components/Text';
import { WorkCard } from '../components/WorkCard';
import { work } from '../data/portfolio';
import { Grid, PageStack, Row } from './layout';

const WorkPage: React.FC = () => {
  const [tech, setTech] = useState('');

  const technologies = useMemo(
    () => Array.from(new Set(work.flatMap((item) => item.techList))).sort(),
    []
  );
  const visible = tech ? work.filter((item) => item.techList.includes(tech)) : work;

  return (
    <PageStack>
      <Section id="work" title="Work" subtitle="Coursework projects from across my program">
        <Row>
          <Label htmlFor="tech-filter" text="Filter by technology" />
          <Dropdown
            id="tech-filter"
            placeholder="All technologies"
            value={tech}
            options={technologies.map((name) => ({ label: name, value: name }))}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setTech(event.target.value)}
          />
        </Row>
        <div role="status" aria-live="polite" style={{ margin: '16px 0' }}>
          <Text
            text={`Showing ${visible.length} of ${work.length} projects${tech ? ` using ${tech}` : ''}.`}
          />
        </div>
        <Grid>
          {visible.map((item) => (
            <WorkCard
              key={item.title}
              title={item.title}
              description={item.description}
              imageUrl={item.image}
              link={item.link}
              linkLabel="View on GitHub"
              techList={item.techList}
            />
          ))}
        </Grid>
      </Section>
    </PageStack>
  );
};

export default WorkPage;
