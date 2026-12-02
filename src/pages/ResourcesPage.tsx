import React, { useState } from 'react';
import { RadioButton } from '../components/RadioButton';
import { ResourceCard } from '../components/ResourceCard';
import { Section } from '../components/Section';
import { resourceCategories, resources } from '../data/portfolio';
import { Grid, PageStack, Row } from './layout';

const ResourcesPage: React.FC = () => {
  const [category, setCategory] = useState<string>('All');
  const visible =
    category === 'All' ? resources : resources.filter((item) => item.category === category);

  return (
    <PageStack>
      <Section id="resources" title="Resources" subtitle="Documentation and guides I rely on">
        <fieldset style={{ border: 0, padding: 0, margin: '0 0 24px 0' }}>
          <legend style={{ marginBottom: 8, fontWeight: 600 }}>Show category</legend>
          <Row>
            {resourceCategories.map((name) => (
              <RadioButton
                key={name}
                name="resource-category"
                label={name}
                value={name}
                checked={category === name}
                onChange={() => setCategory(name)}
              />
            ))}
          </Row>
        </fieldset>
        <Grid>
          {visible.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              icon={item.icon}
              summary={item.summary}
              link={item.link}
            />
          ))}
        </Grid>
      </Section>
    </PageStack>
  );
};

export default ResourcesPage;
