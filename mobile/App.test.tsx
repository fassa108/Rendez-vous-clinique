import { render, screen } from '@testing-library/react-native';

import App from './App';

afterEach(() => jest.restoreAllMocks());

test('affiche que le serveur est en ligne', async () => {
  jest.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true } as Response);
  await render(<App />);
  expect(await screen.findByText('Serveur : en ligne')).toBeTruthy();
});

test('affiche que le serveur est inaccessible', async () => {
  jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('panne'));
  await render(<App />);
  expect(await screen.findByText('Serveur : inaccessible')).toBeTruthy();
});