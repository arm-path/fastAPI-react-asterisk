import {RootState} from './store'

export const appSelector = (state: RootState) => state.app

export const groupSelector = (state: RootState) => state.groups