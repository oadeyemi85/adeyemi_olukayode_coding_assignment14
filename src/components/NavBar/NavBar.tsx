import React, { useState } from 'react';
import styled from 'styled-components';
import { disabledCss, forwardFilter } from '../shared';
import { NavBarProps } from './NavBar.types';

const Header = styled.header.withConfig({
  shouldForwardProp: forwardFilter,
})<NavBarProps>`
  position: sticky;
  top: 0;
  z-index: 10;
  box-sizing: border-box;
  width: 100%;
  padding: 0 32px;
  background-color: ${(props) => props.backgroundColor || '#0f172a'};
  color: ${(props) => props.color || '#ffffff'};

  @media (max-width: 700px) {
    padding: 0 16px;
  }

  ${(props) => props.disabled && disabledCss}
`;

const Inner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  max-width: 1100px;
  margin: 0 auto;
  min-height: 64px;
`;

const Brand = styled.a`
  font-size: 1.2rem;
  font-weight: 700;
  color: inherit;
  text-decoration: none;
`;

const MenuButton = styled.button`
  display: none;
  padding: 8px 12px;
  font-size: 1rem;
  color: inherit;
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 6px;
  cursor: pointer;

  @media (max-width: 700px) {
    display: inline-block;
  }
`;

const Nav = styled.nav<{ $open: boolean }>`
  display: flex;
  gap: 8px;

  @media (max-width: 700px) {
    display: ${(props) => (props.$open ? 'flex' : 'none')};
    flex-direction: column;
    width: 100%;
    padding-bottom: 12px;
  }
`;

const NavItem = styled.a<{ $active: boolean }>`
  padding: 8px 14px;
  border-radius: 6px;
  color: inherit;
  text-decoration: none;
  font-weight: ${(props) => (props.$active ? 700 : 500)};
  background-color: ${(props) => (props.$active ? 'rgba(255, 255, 255, 0.18)' : 'transparent')};

  &:hover,
  &:focus-visible {
    background-color: rgba(255, 255, 255, 0.28);
  }
`;

export const NavBar: React.FC<NavBarProps> = ({
  brand = 'Portfolio',
  links = [],
  activeHref,
  onNavigate,
  disabled = false,
  ...props
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Header data-testid="navbar" disabled={disabled} {...props}>
      <Inner>
        <Brand
          href="/"
          onClick={(event) => {
            if (disabled || !onNavigate) {
              if (disabled) event.preventDefault();
              return;
            }
            event.preventDefault();
            onNavigate('/', event);
          }}
        >
          {brand}
        </Brand>
        <MenuButton
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="primary-navigation"
          disabled={disabled}
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </MenuButton>
        <Nav id="primary-navigation" aria-label="Primary" $open={open}>
          {links.map((link) => (
            <NavItem
              key={link.href}
              href={link.href}
              $active={link.href === activeHref}
              aria-current={link.href === activeHref ? 'page' : undefined}
              onClick={(event) => {
                if (disabled) {
                  event.preventDefault();
                  return;
                }
                setOpen(false);
                if (onNavigate && !link.external) {
                  event.preventDefault();
                  onNavigate(link.href, event);
                }
              }}
            >
              {link.label}
            </NavItem>
          ))}
        </Nav>
      </Inner>
    </Header>
  );
};

export default NavBar;
