import {RootState} from '../store'

export const deviceCUDSelector = (state: RootState) => state.devices.CUD

export const deviceListSelector = (state: RootState) => state.devices.list

export const deviceDetailSelector = (state: RootState) => state.devices.detail

export const modelDeviceSelector = (state: RootState) => state.devices.model