import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Page from '../page'

// Smoke: renders without crashing
it('renders hero title and products grid', () => {
  render(<Page />)
  expect(screen.getByTestId('hero-title')).toBeInTheDocument()
  expect(screen.getByTestId('products-section')).toBeInTheDocument()
  expect(screen.getByTestId('products-grid').children.length).toBeGreaterThan(0)
})

// CTA buttons exist
it('shows Instagram and WhatsApp CTAs', () => {
  render(<Page />)
  expect(screen.getAllByText(/اینستاگرام/)[0]).toBeInTheDocument()
  expect(screen.getAllByText(/واتساپ/)[0]).toBeInTheDocument()
})

// Additional tests
it('WhatsApp CTA uses wa.me and has target+rel', () => {
  render(<Page />)
  const whatsapp = screen.getByText('سفارش سریع').closest('a')
  expect(whatsapp).toHaveAttribute('href')
  expect(whatsapp?.getAttribute('href')).toMatch(/https:\/\/wa\.me\//)
  expect(whatsapp).toHaveAttribute('target', '_blank')
  expect(whatsapp).toHaveAttribute('rel')
})

it('Phone CTA uses tel: scheme', () => {
  render(<Page />)
  const tel = screen.getByText('تماس مستقیم').closest('a')
  expect(tel).toHaveAttribute('href')
  expect(tel?.getAttribute('href')).toMatch(/^tel:/)
})
