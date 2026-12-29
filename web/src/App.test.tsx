import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('affiche que le serveur est en ligne', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))
  render(<App />)
  expect(await screen.findByText('Serveur : en ligne')).toBeTruthy()
})

test('affiche que le serveur est inaccessible', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('panne')))
  render(<App />)
  expect(await screen.findByText('Serveur : inaccessible')).toBeTruthy()
})