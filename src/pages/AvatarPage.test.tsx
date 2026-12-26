import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithUser } from '../test/renderWithUser.tsx'
import AvatarPage from './AvatarPage.tsx'

const user = { id: '1', username: 'quiz_fan', email: 'player@fh-ooe.at', avatar: null }

describe('AvatarPage', () => {
  it('asks to pick an avatar before continuing', async () => {
    const { chooseAvatar } = renderWithUser(<AvatarPage />, '/avatar', { user })

    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))

    expect(screen.getByText('Pick one of the avatars to continue.')).toBeInTheDocument()
    expect(chooseAvatar).not.toHaveBeenCalled()
  })

  it('saves the chosen avatar and goes to the home page', async () => {
    const { chooseAvatar } = renderWithUser(<AvatarPage />, '/avatar', { user })

    await userEvent.click(screen.getByRole('radio', { name: 'Peace' }))
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))

    expect(chooseAvatar).toHaveBeenCalledWith('peace')
    expect(screen.getByText('Home page')).toBeInTheDocument()
  })
})