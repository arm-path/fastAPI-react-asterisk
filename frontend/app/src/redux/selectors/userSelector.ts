import {RootState} from '../store'

export const userCUDSelector = (state: RootState) => state.user.CUDUser

export const userDetailSelector = (state: RootState) => state.user.detail