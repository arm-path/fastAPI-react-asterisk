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
    action: 'create' | 'update' | 'delete' | null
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
        action: null,
        message: '',
        detail: null
    }

}


const groupSlice = createSlice({
    name: 'group',
    initialState,
    reducers: {
        CUDReducer: (state: InitialState, action: PayloadAction) => {
            console.log(state.CUDGroup.detail)
            if (state.CUDGroup.detail) {
                if (state.CUDGroup.action === 'create') {
                    state.entities[state.CUDGroup.detail.id] = state.CUDGroup.detail
                }
                if (state.CUDGroup.action === 'update') {

                    delete state.entities[state.CUDGroup.detail.id]
                    state.entities[state.CUDGroup.detail.id] = state.CUDGroup.detail
                }
                if (state.CUDGroup.action === 'delete') {
                    delete state.entities[state.CUDGroup.detail.id]
                }
            }
            state.CUDGroup = {
                ...state.CUDGroup,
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
                    if (action.payload.data) {
                        const group: DetailGroup = action.payload.data
                        state.entities[group.id] = group
                    }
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
                        action: 'create',
                        status: 'error',
                        message: action.payload.data.detail.msg,
                        detail: null
                    }

                }
                if (action.payload.code === 200) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        status: 'success',
                        action: 'create',
                        message: 'The group was successfully created',
                        detail: action.payload.data
                    }

                }
            })

            .addCase(updateGroup.pending, (state) => {
                state.CUDGroup.loading = true
            })

            .addCase(updateGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                if (action.payload.code >= 400 && action.payload.code < 500) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        action: 'update',
                        status: 'error',
                        message: action.payload.data.detail.msg,
                        detail: null
                    }
                }
                if (action.payload.code === 200) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        action: 'update',
                        status: 'success',
                        message: 'The group was successfully updated',
                        detail: action.payload.data
                    }
                }
            })

            .addCase(deleteGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })
            .addCase(deleteGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                state.CUDGroup = {
                    ...state.CUDGroup,
                    action: 'delete',
                    status: 'success',
                    message: 'The group was successfully deleted',
                    detail: action.payload.data
                }
            })
            .addCase(updatingGroupEntities.pending, (state, action) => {
                state.CUDGroup.loading = true
            })
            .addCase(updatingGroupEntities.fulfilled, (state, action) => {
                console.log(action.payload.data)
                if (action.payload.code === 200) {
                    state.CUDGroup = {
                        ...state.CUDGroup,
                        action: 'update',
                        status: 'success',
                        message: '',
                        detail: action.payload.data
                    }
                }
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

export const updatingGroupEntities = createAppAsyncThunk(
    'group/updatingGroupEntities',
    async (id: number) => {
        return GroupApi.detail(id)
    }
)


export default groupSlice.reducer


export const {CUDReducer,} = groupSlice.actions