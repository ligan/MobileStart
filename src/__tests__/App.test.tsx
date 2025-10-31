import { fireEvent, render } from '@testing-library/react-native';

import App from '@/App';

describe('App', () => {
  it('renders the starter content', () => {
    const { getByText } = render(<App />);

    expect(getByText(/Expo React Native Starter/i)).toBeTruthy();
    expect(getByText(/debugging, testing, error handling/i)).toBeTruthy();
  });

  it('toggles between light and dark modes', () => {
    const { getByText } = render(<App />);

    const toggleButton = getByText(/Switch to dark mode/i);

    fireEvent.press(toggleButton);

    expect(getByText(/Switch to light mode/i)).toBeTruthy();
  });
});
