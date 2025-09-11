import {createSlice, PayloadAction} from '@reduxjs/toolkit'

import {BaseDetailSip} from './sipSlice'
import {BaseGroup} from './groupSlice'
import {createAppAsyncThunk} from '../utils'
import {DeviceApi, modelDeviceApi} from '../../api/devices'


export type BaseModel = {
    title: string,
}

export interface DetailModel extends BaseModel {
    id: number,
}

export type BaseDevice = {
    title: string
}

export interface DeviceInGroups extends BaseDevice {
    id: number
}

export interface ListItemsDevice extends DeviceInGroups {
    group_id: number
    model_id: number
    sip: string | null
    ip_address: string | null
    port: string | null
    model: DetailModel
    user: string | null,
    sn: string | null
}

export type BaseDetailDevice = Omit<ListItemsDevice, 'model'>

export type ListDevice = {
    items: ListItemsDevice[]
    total: number
    page: number
    size: number
    pages: number
    loading: boolean
}

export interface DetailDevice extends Omit<ListItemsDevice, 'sip'> {
    sip_id: string
    password: string
    sip: BaseDetailSip
    model: DetailModel
    group: BaseGroup
}

type InitialState = {
    list: ListDevice
    detail: {
        loading: boolean
        error: string
        data: DetailDevice | null
    },
    model: {
        items: DetailModel[],
        loading: boolean
    }
    CUD: {
        loading: boolean
        status: 'waiting' | 'success' | 'error' | 'warning',
        action: 'create' | 'update' | 'delete' | null,
        message: string,
        detail: DetailDevice | null

    }
}

export const initialState: InitialState = {
    list: {
        items: [],
        total: 1,
        page: 1,
        size: 1,
        pages: 1,
        loading: false
    },

    model: {
        items: [],
        loading: false,
    },

    detail: {
        loading: false,
        error: '',
        data: null
    },

    CUD: {
        loading: false,
        status: 'waiting',
        action: null,
        message: '',
        detail: null
    }
}

const deviceSlice = createSlice({
    name: 'device',
    initialState,
    reducers: {
        afterCUDDeviceReducer: (state: InitialState, action: PayloadAction) => {
            state.CUD = {
                loading: false,
                status: 'waiting',
                action: null,
                message: '',
                detail: null
            }
        }
    },
    extraReducers: builder => {
        builder.addCase(createDevice.pending, (state) => {
            state.CUD.loading = true
        })
        builder.addCase(createDevice.fulfilled, (state, action) => {
            state.CUD.loading = false
            state.CUD.action = 'create'
            if (action.payload.code === 422) {
                state.CUD = {
                    ...state.CUD,
                    status: 'error',
                    message: action.payload.data.detail[0].msg
                }
            } else if (action.payload.code === 409) {
                if (action.payload.data.detail.detail[0] === 1062) {
                    state.CUD = {
                        ...state.CUD,
                        status: 'error',
                        message: action.payload.data.detail.detail[1]
                    }
                }

            } else if (action.payload.code === 200) {
                state.CUD = {
                    ...state.CUD,
                    status: 'success',
                    message: 'Device successfully created'
                }
                // state.list.items.push(action.payload.data)

            } else {
                state.CUD = {
                    ...state.CUD,
                    status: 'error',
                    message: 'Fatal error!'
                }
            }
        })
        builder.addCase(updateDevice.pending, (state) => {
            state.CUD.loading = true
        })
        builder.addCase(updateDevice.fulfilled, (state, action) => {
            state.CUD.loading = false
            state.CUD.action = 'update'
            if (action.payload.code === 422) {
                state.CUD = {
                    ...state.CUD,
                    status: 'error',
                    message: action.payload.data.detail[0].msg
                }
            } else if (action.payload.code === 409) {
                // @ts-ignore
                if (typeof action.payload.data.detail.detail === Array) {
                    if (action.payload.data.detail.detail[0] === 1062) {
                        state.CUD = {
                            ...state.CUD,
                            status: 'error',
                            message: action.payload.data.detail.detail[1]
                        }
                    }
                } else {
                    state.CUD = {
                        ...state.CUD,
                        status: 'error',
                        message: action.payload.data.detail.msg
                    }
                }


            } else if (action.payload.code === 200) {
                state.CUD = {
                    ...state.CUD,
                    status: 'success',
                    message: 'Device successfully updated'
                }
                let listItems = state.list.items.filter(
                    (item: ListItemsDevice) => action.payload.data.id !== item.id
                )
                listItems.push(action.payload.data)
                state.list.items = listItems
            } else {
                state.CUD = {
                    ...state.CUD,
                    status: 'error',
                    message: 'Fatal error!'
                }
            }
        })
        builder.addCase(listDevice.pending, (state) => {
            state.list.loading = true
        })
        builder.addCase(listDevice.fulfilled, (state, action) => {
            state.list.loading = false
            if (action.payload.code === 200) {
                state.list = {
                    ...state.list.items,
                    ...action.payload.data
                }
            }
        })
        builder.addCase(detailDevice.pending, (state, action) => {
            state.detail.loading = true
        })
        builder.addCase(detailDevice.fulfilled, (state, action) => {
            state.detail.loading = false
            if (action.payload.code === 200) {
                state.detail.error = ''
                state.detail.data = action.payload.data
            }
        })
        builder.addCase(deleteDevice.pending, (state, action) => {
            state.CUD.loading = true
            state.CUD.action = 'delete'
        })
        builder.addCase(deleteDevice.fulfilled, (state, action) => {
            if (action.payload.code === 200 || action.payload.code == 204) {
                state.CUD = {
                    ...state.CUD,
                    status: 'success',
                    message: 'User successfully deleted'
                }
                state.list.items = state.list.items.filter(item => state.detail.data?.id !== item.id)

            } else {
                state.CUD = {
                    ...state.CUD,
                    status: 'error',
                    message: 'Fatal error!'
                }
            }
        })
        builder.addCase(listModelDevice.pending, (state, action) => {
            state.model.loading = true
            state.detail.loading = true
        })
        builder.addCase(listModelDevice.fulfilled, (state, action) => {
            state.model.loading = false
            state.detail.loading = false
            if (action.payload.code === 200) {
                state.model.items = action.payload.data
            }

        })
    }
})

type ListDeviceDataType = {
    page: number
}

export const listDevice = createAppAsyncThunk(
    'listDevice',
    (data: ListDeviceDataType) => DeviceApi.list(data.page)
)

export const detailDevice = createAppAsyncThunk(
    'detailDevice',
    (id: number) => DeviceApi.detail(id)
)

export interface CreateDeviceDataType extends Omit<ListItemsDevice, 'id' | 'model' | 'sip'> {
    password: string | null
}

export const createDevice = createAppAsyncThunk(
    'createDevice',
    (data: CreateDeviceDataType) => DeviceApi.create({...data})
)

export interface UpdateDeviceDataType extends CreateDeviceDataType {
    id: number
}

export const updateDevice = createAppAsyncThunk(
    'updateDevice',
    (data: UpdateDeviceDataType) => DeviceApi.update({...data})
)

export const deleteDevice = createAppAsyncThunk(
    'deleteDevice',
    (id: number) => DeviceApi.delete(id)
)

export const listModelDevice = createAppAsyncThunk(
    'listModelDevice',
    () => modelDeviceApi.list()
)

export default deviceSlice.reducer
export const {afterCUDDeviceReducer,} = deviceSlice.actions