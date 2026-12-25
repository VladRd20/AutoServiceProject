// @vitest-environment jsdom
import React, { useState } from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Totaluri from '../../src/renderer/src/components/Totaluri'

afterEach(cleanup)

const PIESE = [{ id: 'p', denumire: 'Filtru', cantitate: 1, pretUnitar: 100 }]
const LUCRARI = [{ id: 'l', denumire: 'Manoperă', cantitate: 1, pret: 50 }]

function Harness({ initial = [0, 0], errors, resetKey = 0 }) {
  const [piese, setPiese] = useState(initial[0])
  const [lucrari, setLucrari] = useState(initial[1])
  return (
    <Totaluri
      piese={PIESE}
      lucrari={LUCRARI}
      reducerePiesePercent={piese}
      reducereLucrariPercent={lucrari}
      onChangeReducerePiese={setPiese}
      onChangeReducereLucrari={setLucrari}
      errors={errors}
      resetKey={resetKey}
    />
  )
}

const input = () => screen.queryByLabelText('Reducere piese (%)')
const add = () => screen.queryByRole('button', { name: 'Adaugă reducere' })
const hide = () => screen.queryByRole('button', { name: 'Ascunde reducerea' })

describe('Totaluri', () => {
  it('fara reducere: forma compacta, fara campuri', () => {
    const { container } = render(<Harness />)
    expect(input()).toBeNull()
    // useShortcuts ar lua aria-expanded drept lista de completare si ar bloca Ctrl+Enter
    expect(add().hasAttribute('aria-expanded')).toBe(false)
    const rows = [...container.querySelectorAll('.rand')].map((r) => r.textContent.replace(/\s+/g, ' '))
    expect(rows).toHaveLength(3)
    expect(rows[0]).toMatch(/^Piese.*100/)
    expect(rows[1]).toMatch(/^Lucrări.*50/)
    expect(rows[2]).toMatch(/^Total final.*150/)
  })

  it('deschide, pune focus pe prima reducere si se poate inchide la loc', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await user.click(add())
    expect(document.activeElement).toBe(input())
    await user.click(hide())
    expect(input()).toBeNull()
    expect(document.activeElement).toBe(add())
  })

  it.each([[[10, 0]], [[0, '5']], [['abc', 0]], [[-5, 0]]])('reducere %j: mereu vizibila', (initial) => {
    render(<Harness initial={initial} />)
    expect(input()).not.toBeNull()
    expect(add()).toBeNull()
    expect(hide()).toBeNull()
  })

  it('golirea la 0 nu inchide tabelul sub cursor', async () => {
    const user = userEvent.setup()
    render(<Harness initial={[10, 0]} />)
    await user.click(input())
    await user.clear(input())
    await user.type(input(), '0')
    expect(document.activeElement).toBe(input())
    await user.tab()
    expect(input()).not.toBeNull()
    expect(hide()).not.toBeNull()
  })

  it('eroare de reducere: tabel deschis, camp marcat si focusabil', () => {
    const { rerender } = render(<Harness />)
    rerender(<Harness errors={{ reducerePiesePercent: 'Reducere invalidă (0-100%)' }} />)
    const el = document.querySelector('[aria-invalid="true"]')
    expect(el.id).toBe('reducere-piese')
    expect(el.getAttribute('aria-describedby')).toBe('reducere-piese-error')
    el.focus()
    expect(document.activeElement).toBe(el)
    expect(hide()).toBeNull()
  })

  it('alta fisa reseteaza starea dupa reducerile ei', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Harness resetKey={1} />)
    await user.click(add())
    rerender(<Harness resetKey={2} />)
    expect(input()).toBeNull()
    const props = { piese: PIESE, lucrari: LUCRARI, reducereLucrariPercent: 0 }
    rerender(<Totaluri {...props} reducerePiesePercent={10} resetKey={3} />)
    expect(input()).not.toBeNull()
    rerender(<Totaluri {...props} reducerePiesePercent={0} resetKey={4} />)
    expect(input()).toBeNull()
  })
})
