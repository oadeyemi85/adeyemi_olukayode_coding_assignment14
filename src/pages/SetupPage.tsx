import React from 'react';
import { CodeBlock } from '../components/CodeBlock';
import { Section } from '../components/Section';
import { Table } from '../components/Table';
import { TableCell } from '../components/TableCell';
import { TableHeader } from '../components/TableHeader';
import { TableRow } from '../components/TableRow';
import { Text } from '../components/Text';
import { editorFont, terminalSetup, vscodeExtensions, vscodeSettings } from '../data/portfolio';
import { PageStack, Stack } from './layout';

const SetupPage: React.FC = () => (
  <PageStack>
    <Section id="vscode" title="VS Code setup" subtitle="Extensions and settings I use">
      <Stack>
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell isHeader>Extension</TableCell>
              <TableCell isHeader>Why I use it</TableCell>
            </TableRow>
          </TableHeader>
          <tbody>
            {vscodeExtensions.map((extension) => (
              <TableRow key={extension.name}>
                <TableCell>{extension.name}</TableCell>
                <TableCell>{extension.purpose}</TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
        <CodeBlock title="settings.json" code={vscodeSettings} />
      </Stack>
    </Section>

    <Section id="terminal" title="Terminal setup" subtitle="Where I run git, npm and Docker">
      <Stack>
        <Text text={terminalSetup.description} />
        <CodeBlock title="Check the tools are installed" code={terminalSetup.commands} />
        <CodeBlock title="Terminal settings" code={terminalSetup.settings} />
      </Stack>
    </Section>

    <Section
      id="font"
      title="Preferred editor font"
      subtitle={`${editorFont.name}, then ${editorFont.fallback}`}
    >
      <Stack>
        <Text text={editorFont.description} />
        <CodeBlock title="Font settings" code={editorFont.settings} />
      </Stack>
    </Section>
  </PageStack>
);

export default SetupPage;
