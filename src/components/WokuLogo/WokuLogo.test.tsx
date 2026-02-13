/**
 * WokuLogo Component Tests
 */
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import WokuLogo from './WokuLogo';

describe('WokuLogo', () => {
  it('should render an svg element', () => {
    render(<WokuLogo />);

    const svg = document.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should have correct default dimensions', () => {
    render(<WokuLogo />);

    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('width', '120');
    expect(svg).toHaveAttribute('height', '44');
  });

  it('should have correct viewBox', () => {
    render(<WokuLogo />);

    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 120 44');
  });

  it('should use default color when currentColor is not provided', () => {
    render(<WokuLogo />);

    const path = document.querySelector('path');
    expect(path).toHaveAttribute('fill', '#5149E7');
  });

  it('should use custom color when currentColor is provided', () => {
    render(<WokuLogo currentColor="#FF0000" />);

    const path = document.querySelector('path');
    expect(path).toHaveAttribute('fill', '#FF0000');
  });

  it('should apply custom className', () => {
    render(<WokuLogo className="custom-logo-class" />);

    const svg = document.querySelector('svg');
    expect(svg).toHaveClass('custom-logo-class');
  });

  it('should pass additional props to svg element', () => {
    render(<WokuLogo data-testid="woku-logo" aria-label="Woku Logo" />);

    const svg = screen.getByTestId('woku-logo');
    expect(svg).toHaveAttribute('aria-label', 'Woku Logo');
  });

  it('should have xmlns attribute', () => {
    render(<WokuLogo />);

    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg');
  });

  it('should have fill none on svg', () => {
    render(<WokuLogo />);

    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('fill', 'none');
  });

  it('should contain a path element with the logo', () => {
    render(<WokuLogo />);

    const paths = document.querySelectorAll('path');
    expect(paths).toHaveLength(1);
  });

  it('should allow overriding width and height', () => {
    render(<WokuLogo width={200} height={80} />);

    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('width', '200');
    expect(svg).toHaveAttribute('height', '80');
  });
});
