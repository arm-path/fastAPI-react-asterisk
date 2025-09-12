import {RootState} from '../store'

export const sipCUDSelector = (state: RootState) => state.sip.CUD

export const sipListSelector = (state: RootState) => state.sip.list

export const sipDetailSelector = (state: RootState) => state.sip.detail
