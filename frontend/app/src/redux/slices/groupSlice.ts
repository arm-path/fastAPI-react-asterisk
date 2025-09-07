import {createSlice, PayloadAction} from '@reduxjs/toolkit'

import {GroupApi} from '../../api/groups'
import {createAppAsyncThunk} from '../utils'
import {UserInGroups} from './userSlice'
import {DeviceInGroups} from './deviceSlice'


export type BaseGroup = {
    id: number
    title: string
    logical_address: number
    group_id: number
}

export interface DetailGroup extends BaseGroup {
    groups: Array<DetailGroup>
    users: Array<UserInGroups>
    devices: Array<DeviceInGroups>
}

export type CreateGroup = Omit<BaseGroup, 'id'>

export type UpdateGroup = Omit<BaseGroup, 'group_id'>


type CUDGroup = {
    loading: boolean
    status: 'error' | 'success' | 'warning' | 'waiting'
    message: string
    detail: DetailGroup | null
}


type InitialState = {
    list: DetailGroup[],
    entities: Record<number, DetailGroup>,
    loading: boolean,
    CUDGroup: CUDGroup
}


const initialState: InitialState = {
    list: [],
    entities: {},
    loading: true,
    CUDGroup: {
        loading: false,
        status: 'waiting',
        message: '',
        detail: null
    }

}


const groupSlice = createSlice({
    name: 'group',
    initialState,
    reducers: {
        createdReducer: (state: InitialState, action: PayloadAction) => {
            if (state.CUDGroup.detail) {
                state.entities[state.CUDGroup.detail.id] = state.CUDGroup.detail
            }
            state.CUDGroup = {
                loading: false,
                status: 'waiting',
                message: '',
                detail: null
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(listGroup.pending, (state: InitialState) => {
                state.loading = true
            })

            .addCase(listGroup.fulfilled, (state: InitialState, action) => {
                state.loading = false
                if (action.payload.code === 200) state.list = action.payload.data
            })

            .addCase(detailGroup.pending, (state: InitialState, action) => {
                state.loading = true
            })

            .addCase(detailGroup.fulfilled, (state: InitialState, action) => {
                state.loading = false
                if (action.payload.code === 200) {
                    const group: DetailGroup = action.payload.data
                    state.entities[group.id] = group
                }
            })

            .addCase(createGroup.pending, (state: InitialState, action) => {
                state.CUDGroup.loading = true
            })

            .addCase(createGroup.fulfilled, (state: InitialState, action) => {
                state.CUDGroup.loading = false
                if (action.payload.code >= 400 && action.payload.code < 500) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        status: 'error',
                        message: action.payload.data.detail.msg,
                        detail: null
                    }

                }
                if (action.payload.code === 200) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        status: 'success',
                        message: 'The group was successfully created',
                        detail: action.payload.data
                    }
                    const group: DetailGroup = action.payload.data
                    state.entities[group.id] = group

                }
            })

            .addCase(updateGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })

            .addCase(updateGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                if (action.payload.code >= 400 && action.payload.code < 500) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        status: 'error',
                        message: action.payload.data.detail.msg,
                        detail: null
                    }
                }
                if (action.payload.code === 200) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        status: 'success',
                        message: 'The group was successfully created',
                        detail: action.payload.data
                    }
                }
            })

            .addCase(deleteGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })
            .addCase(deleteGroup.fulfilled, (state, action) => {
                // state.CUDGroup.loading = false
                // state.CUDGroup.success = {
                //     message: 'The group was successfully deleted',
                //     group: null,
                //     done: true
                // }
            })
    }
})


export const listGroup = createAppAsyncThunk(
    'group/list',
    async () => await GroupApi.list()
)

export const detailGroup = createAppAsyncThunk(
    'group/detail',
    async (group_id: number) => {
        return await GroupApi.detail(group_id)
    }
)


export const createGroup = createAppAsyncThunk(
    'group/create',
    async (data: CreateGroup) => {
        return await GroupApi.create(data.title, data.logical_address, data.group_id)
    }
)

export const updateGroup = createAppAsyncThunk(
    'group/update',
    async (data: UpdateGroup) => {
        return await GroupApi.update(data.id, data.title, data.logical_address)
    }
)

export const deleteGroup = createAppAsyncThunk(
    'group/delete',
    async (id: number) => {
        return await GroupApi.delete(id)
    }
)


export default groupSlice.reducer


export const {createdReducer,} = groupSlice.actions