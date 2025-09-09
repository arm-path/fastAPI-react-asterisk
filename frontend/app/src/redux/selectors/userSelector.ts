import {RootState} from '../store'

export const userCUDSelector = (state: RootState) => state.user.CUDUser

export const userListSelector = (state: RootState) => state.user.list

export const userDetailSelector = (state: RootState) => state.user.detail