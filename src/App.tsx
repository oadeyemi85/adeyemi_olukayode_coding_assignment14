import React from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import styled, { createGlobalStyle } from 'styled-components';
import { Footer } from './components/Footer';
import { NavBar } from './components/NavBar';
import { githubUrl, profile } from './data/portfolio';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ResourcesPage from './pages/ResourcesPage';
import SetupPage from './pages/SetupPage';
import SkillsPage from './pages/SkillsPage';
import WorkPage from './pages/WorkPage';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    color: #0f172a;
    background-color: #f1f5f9;
  }

  a {
    color: #1d4ed8;
  }

  :focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 2px;
  }
`;

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px;

  @media (max-width: 600px) {
    padding: 20px 12px;
  }
`;

const links = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Skills', href: '/skills' },
  { label: 'Resources', href: '/resources' },
  { label: 'Developer Setup', href: '/setup' },
  { label: 'Storybook', href: '/storybook/', external: true },
];

const App: React.FC = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <Shell>
      <GlobalStyle />
      <NavBar
        brand={profile.name}
        links={links}
        activeHref={pathname}
        onNavigate={(href) => navigate(href)}
      />
      <Main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/setup" element={<SetupPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Main>
      <Footer text={`© 2026 ${profile.name}. Built with the UI Garden component library.`}>
        <span>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {' · '}
          <a href="/storybook/">Storybook</a>
        </span>
      </Footer>
    </Shell>
  );
};

export default App;
