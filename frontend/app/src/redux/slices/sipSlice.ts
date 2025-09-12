import {createSlice, PayloadAction} from '@reduxjs/toolkit'

import {DeviceInGroups} from './deviceSlice'
import {BaseDetailUser} from './userSlice'
import {createAppAsyncThunk} from '../utils'
import {SipApi} from '../../api/sip'


export type BaseSip = {
    id: number;
    username: string;
}

export interface BaseDetailSip extends BaseSip {
    password: string;
}

type AorsSip = {
    id: string
    max_contacts: number
}


type EndpointsSip = {
    id: string
    transport: string
    context: string
    aors: string
    aor_obj: AorsSip
    auth: string
    device: DeviceInGroups | null
    user: BaseDetailUser | null
}

export interface AuthSip extends BaseDetailSip {
    auth_type: string
    endpoints: EndpointsSip[]
}

export interface ListAuthSip{
    items: AuthSip[]
    total: number
    page: number
    size: number
    pages: number
}


export type SipUpdateData = {
    id: number
    password: string
    auth_type?: 'userpass' | 'md5' | 'google_oauth' | null
    context?: string | null
}

type InitialState = {
    list: ListAuthSip
    loading: boolean
    detail: {
        loading: boolean
        error: string
        data: AuthSip | null
    }
    CUD: {
        loading: boolean
        status: 'waiting' | 'success' | 'error' | 'warning',
        action: 'create' | 'update' | 'delete' | null,
        message: string,
        detail: AuthSip | null

    }
}

const initialState: InitialState = {
    list: {
        items: [],
        total: 1,
        page: 1,
        size: 1,
        pages: 1
    },
    loading: false,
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

const sipSlice = createSlice({
    name: 'sip',
    initialState,
    reducers: {
        afterCUDSIPReducer: (state: InitialState, action: PayloadAction) => {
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
        builder.addCase(updateSip.pending, (state) => {
            state.CUD.loading = true
            state.CUD.action = 'update'
        })
        builder.addCase(updateSip.fulfilled, (state, action) => {
            state.CUD.loading = false
            if (action.payload.code === 422) {
                state.CUD = {
                    ...state.CUD,
                    status: 'error',
                    message: action.payload.data.detail[0].msg
                }
            } else if (action.payload.code === 200) {
                state.CUD = {
                    ...state.CUD,
                    status: 'success',
                    message: 'Sip successfully updated'
                }
                let listItems: AuthSip[] = state.list.items.filter((item: AuthSip) => action.payload.data.id !== item.id)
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
        builder.addCase(listSip.pending, (state) => {
            state.loading = true
        })
        builder.addCase(listSip.fulfilled, (state, action) => {
            state.loading = false
            if (action.payload.code === 200) {
                state.list = {
                    ...state.list.items,
                    ...action.payload.data
                }
            }
        })
        builder.addCase(detailSip.pending, (state, action) => {
            state.detail.loading = true
        })
        builder.addCase(detailSip.fulfilled, (state, action) => {
            state.detail.loading = false
            if (action.payload.code === 200) {
                state.detail.error = ''
                state.detail.data = action.payload.data
            }
        })
    }
})


export const listSip = createAppAsyncThunk(
    'listSip',
    (page: number = 1) => SipApi.list(page)
)

export const detailSip = createAppAsyncThunk(
    'detailSip',
    (id: number) => SipApi.detail(id)
)


export const updateSip = createAppAsyncThunk(
    'updateDevice',
    (data: SipUpdateData) => SipApi.update(data)
)

export default sipSlice.reducer
export const {afterCUDSIPReducer,} = sipSlice.actions

