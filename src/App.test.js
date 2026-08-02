import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio loading screen', () => {
  render(<App />);
  const loadingText = screen.getByText(/Loading experience/i);
  expect(loadingText).toBeInTheDocument();
});
