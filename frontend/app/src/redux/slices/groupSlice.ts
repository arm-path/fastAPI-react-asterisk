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


type CUDGroup = {
    loading: boolean
    status: 'error' | 'success' | 'warning' | 'waiting'
    message: string
    detail: BaseGroup | null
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
        createdUpdatedReducer: (state: InitialState, action: PayloadAction) => {
            // state.CUDGroup.success = {
            //     message: state.CUDGroup.success.message,
            //     group: state.CUDGroup.success.group,
            //     done: false
            // }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(listGroup.pending, (state) => {
                state.loading = true
            })
            .addCase(listGroup.fulfilled, (state, action) => {
                state.loading = false
                if (action.payload.code === 200) state.list = action.payload.data
            })

            .addCase(detailGroup.pending, (state, action) => {
                state.loading = true
            })

            .addCase(detailGroup.fulfilled, (state, action) => {
                state.loading = false
                if (action.payload.code === 200) {
                    const group = action.payload.data
                    state.entities[group.id] = group
                }
            })


            .addCase(createGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })
            .addCase(createGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                if (action.payload.code >= 400 && action.payload.code < 500) {
                    // state.CUDGroup.error = action.payload.data.detail.msg
                    // state.CUDGroup.success = {
                    //     message: '',
                    //     group: null,
                    //     done: false
                    // }

                }
                if (action.payload.code === 200) {
                    // state.CUDGroup.success = {
                    //     message: 'The group was successfully created',
                    //     group: action.payload.data,
                    //     done: true
                    // }

                }
            })
            .addCase(updateGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })

            .addCase(updateGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                if (action.payload.code >= 400 && action.payload.code < 500) {
                    // state.CUDGroup.error = action.payload.data.detail.msg
                    // state.CUDGroup.success = {
                    //     message: '',
                    //     group: null,
                    //     done: false
                    // }

                }
                if (action.payload.code === 200) {
                    // state.CUDGroup.success = {
                    //     message: 'The group was successfully updated',
                    //     group: action.payload.data,
                    //     done: true
                    // }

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


type createUpdateGroupDataType = {
    title: string
    logical_address: number
    group_id: number
}

export const createGroup = createAppAsyncThunk(
    'group/create',
    async (data: createUpdateGroupDataType) => {
        return await GroupApi.create(data.title, data.logical_address, data.group_id)
    }
)

export const updateGroup = createAppAsyncThunk(
    'group/update',
    async (data: createUpdateGroupDataType) => {
        return await GroupApi.update(data.title, data.logical_address, data.group_id)
    }
)

export const deleteGroup = createAppAsyncThunk(
    'group/delete',
    async (group_id: number) => {
        return await GroupApi.delete(group_id)
    }
)


export default groupSlice.reducer


export const {createdUpdatedReducer,} = groupSlice.actions