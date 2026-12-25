// @vitest-environment jsdom
import React, { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ActivationScreen from '../../src/renderer/src/components/ActivationScreen'

let activate
beforeEach(() => {
  activate = vi.fn().mockResolvedValue({ ok: false, error: { message: 'Cheie de licență invalidă.' } })
  window.serviceAuto = { license: { activate } }
})
afterEach(cleanup)

const field = () => screen.getByLabelText('Cheie de licență')
const submit = () => screen.getByRole('button', { name: /Activează|Se activează/ })

function Overlay() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>Introdu cheia</button>
      {open && <ActivationScreen revoked overlay onClose={() => setOpen(false)} onActivated={() => {}} />}
    </>
  )
}

describe('ActivationScreen', () => {
  it('prima pornire: focus pe camp, fara dialog, buton inactiv', () => {
    render(<ActivationScreen onActivated={() => {}} />)
    expect(document.activeElement).toBe(field())
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Închide' })).toBeNull()
    expect(submit().disabled).toBe(true)
  })

  it('eroare: langa camp, cu aria; focusul ramane pe camp', async () => {
    const user = userEvent.setup()
    render(<ActivationScreen onActivated={() => {}} />)
    await user.type(field(), '  abc  ')
    await user.click(submit())
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toBe('Cheie de licență invalidă.')
    expect(field().getAttribute('aria-invalid')).toBe('true')
    expect(field().getAttribute('aria-describedby').split(' ')).toContain(alert.id)
    expect(activate).toHaveBeenCalledWith('abc')
    expect(document.activeElement).toBe(field())
  })

  it('Ctrl+Enter trimite o singura data, arata ocupat si nu ajunge la document', async () => {
    const user = userEvent.setup()
    let done
    activate.mockReturnValue(new Promise((r) => (done = r)))
    const onActivated = vi.fn()
    const outside = vi.fn()
    render(<ActivationScreen onActivated={onActivated} />)
    await user.type(field(), 'abc')
    document.addEventListener('keydown', (e) => e.key === 'Enter' && outside())
    await user.keyboard('{Control>}{Enter}{Enter}{/Control}')
    expect(activate).toHaveBeenCalledTimes(1)
    expect(outside).not.toHaveBeenCalled()
    expect(submit().textContent).toBe('Se activează...')
    expect(submit().disabled).toBe(true)
    done({ ok: true })
    await vi.waitFor(() => expect(onActivated).toHaveBeenCalledTimes(1))
  })

  it('apel care arunca: mesajul erorii', async () => {
    const user = userEvent.setup()
    activate.mockRejectedValue(new Error(''))
    render(<ActivationScreen onActivated={() => {}} />)
    await user.type(field(), 'abc')
    await user.click(submit())
    expect((await screen.findByRole('alert')).textContent).toBe('Activarea a eșuat. Încearcă din nou.')
  })

  it('overlay revocat: dialog cu titlu, nota fara alert, capcana de focus, Escape si revenire', async () => {
    const user = userEvent.setup()
    render(<Overlay />)
    const opener = screen.getByRole('button', { name: 'Introdu cheia' })
    await user.click(opener)
    const dialog = screen.getByRole('dialog', { name: 'Activare licență' })
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(screen.queryByRole('alert')).toBeNull()
    expect(screen.getByText(/a fost revocată/).className).toBe('activation-notice')
    expect(document.activeElement).toBe(field())
    for (let i = 0; i < 4; i++) {
      await user.tab()
      expect(dialog.contains(document.activeElement)).toBe(true)
    }
    await user.tab({ shift: true })
    expect(dialog.contains(document.activeElement)).toBe(true)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(opener)
  })
  it('cat timp cheia se verifica nu se inchide; eroarea ramane vizibila', async () => {
    const user = userEvent.setup()
    let done
    activate.mockReturnValue(new Promise((r) => (done = r)))
    render(<Overlay />)
    await user.click(screen.getByRole('button', { name: 'Introdu cheia' }))
    await user.type(field(), 'abc')
    await user.click(submit())
    await user.keyboard('{Escape}')
    expect(screen.getByRole('dialog')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Închide' }).disabled).toBe(true)
    done({ ok: false, error: { message: 'Cheie de licență invalidă.' } })
    expect((await screen.findByRole('alert')).textContent).toBe('Cheie de licență invalidă.')
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
