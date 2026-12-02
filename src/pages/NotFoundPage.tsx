import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { Text } from '../components/Text';
import { Stack } from './layout';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Section title="Page not found" subtitle="Error 404">
      <Stack>
        <Text text="Sorry, that page does not exist. Use the menu or go back to the home page." />
        <div>
          <Button text="Back to home" onClick={() => navigate('/')} />
        </div>
      </Stack>
    </Section>
  );
};

export default NotFoundPage;
