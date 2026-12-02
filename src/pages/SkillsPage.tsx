import React from 'react';
import { Section } from '../components/Section';
import { Table } from '../components/Table';
import { TableCell } from '../components/TableCell';
import { TableHeader } from '../components/TableHeader';
import { TableRow } from '../components/TableRow';
import { Tag } from '../components/Tag';
import { Text } from '../components/Text';
import { languagesAndFrameworks, skillsDescription, tools } from '../data/portfolio';
import { List, PageStack } from './layout';

const SkillsPage: React.FC = () => (
  <PageStack>
    <Section id="skills" title="Skills" subtitle="How I like to work">
      <Text text={skillsDescription} />
    </Section>

    <Section id="languages" title="Languages and frameworks">
      <List aria-label="Languages and frameworks">
        {languagesAndFrameworks.map((skill) => (
          <li key={skill.name}>
            <Tag label={skill.name} />
          </li>
        ))}
      </List>
      <Table>
        <TableHeader>
          <TableRow>
            <TableCell isHeader>Skill</TableCell>
            <TableCell isHeader>Level</TableCell>
            <TableCell isHeader>Used for</TableCell>
          </TableRow>
        </TableHeader>
        <tbody>
          {languagesAndFrameworks.map((skill) => (
            <TableRow key={skill.name}>
              <TableCell>{skill.name}</TableCell>
              <TableCell>{skill.level}</TableCell>
              <TableCell>{skill.usedFor}</TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </Section>

    <Section id="tools" title="Tools">
      <List aria-label="Tools">
        {tools.map((tool) => (
          <li key={tool.name}>
            <Tag label={tool.name} backgroundColor="#dcfce7" color="#166534" />
          </li>
        ))}
      </List>
      <Table>
        <TableHeader>
          <TableRow>
            <TableCell isHeader>Tool</TableCell>
            <TableCell isHeader>What I use it for</TableCell>
          </TableRow>
        </TableHeader>
        <tbody>
          {tools.map((tool) => (
            <TableRow key={tool.name}>
              <TableCell>{tool.name}</TableCell>
              <TableCell>{tool.purpose}</TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </Section>
  </PageStack>
);

export default SkillsPage;
