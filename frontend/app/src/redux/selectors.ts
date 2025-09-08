import {RootState} from './store'

export const appSelector = (state: RootState) => state.app

export const userFormSelector = (state: RootState) => state.user.CUDUser

export const userDetailSelector = (state: RootState) => state.user.detail