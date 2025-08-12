import {createSlice, PayloadAction, Slice} from '@reduxjs/toolkit'

import {GroupApi} from '../../api/groups'
import {createAppAsyncThunk} from '../utils'


type User = {
    id: number
    username: string
}

type Device = {
    title: string
    id: number
}

export type BaseGroup = {
    id: number
    title: string
    logical_address: number
    group_id: number
}

type Group = {
    id: number
    title: string
    users: User[]
    devices: Device[]
    groups: Group[]
}

export type StructureGroup = {
    id: number
    title: string
    logical_address: number
    users: User[]
    devices: Device[]
    groups: Group[]
}

type CreateGroup = {
    loading: boolean
    error: string
    success: {
        message: string,
        group: BaseGroup | null
        done: boolean
    }
}

type InitialState = {
    structureGroups: StructureGroup[],
    loading: boolean,
    CUDGroup: CreateGroup
}

const initialState: InitialState = {
    structureGroups: [],
    loading: true,
    CUDGroup: {
        loading: false,
        error: '',
        success: {
            message: '',
            group: null,
            done: false
        }
    }

}


const groupSlice= createSlice({
    name: 'group',
    initialState,
    reducers: {
        createdUpdatedReducer: (state: InitialState, action: PayloadAction) => {
            state.CUDGroup.success = {
                message: state.CUDGroup.success.message,
                group: state.CUDGroup.success.group,
                done: false
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getListGroup.pending, (state, action) => {
                state.loading = true
            })
            .addCase(getListGroup.fulfilled, (state, action) => {
                state.loading = false
                if (action.payload.code === 200) state.structureGroups = action.payload.data
            })
            .addCase(createGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })
            .addCase(createGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                if (action.payload.code >= 400 && action.payload.code < 500) {
                    state.CUDGroup.error = action.payload.data.detail.msg
                    state.CUDGroup.success = {
                        message: '',
                        group: null,
                        done: false
                    }

                }
                if (action.payload.code === 200) {
                    state.CUDGroup.success = {
                        message: 'The group was successfully created',
                        group: action.payload.data,
                        done: true
                    }

                }
            })
            .addCase(updateGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })

            .addCase(updateGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                if (action.payload.code >= 400 && action.payload.code < 500) {
                    state.CUDGroup.error = action.payload.data.detail.msg
                    state.CUDGroup.success = {
                        message: '',
                        group: null,
                        done: false
                    }

                }
                if (action.payload.code === 200) {
                    state.CUDGroup.success = {
                        message: 'The group was successfully updated',
                        group: action.payload.data,
                        done: true
                    }

                }
            })

            .addCase(deleteGroup.pending, (state, action) => {
                state.CUDGroup.loading = true
            })
            .addCase(deleteGroup.fulfilled, (state, action) => {
                state.CUDGroup.loading = false
                state.CUDGroup.success = {
                    message: 'The group was successfully deleted',
                    group: null,
                    done: true
                }
            })
    }
})


export const getListGroup = createAppAsyncThunk(
    'group/list',
    async () => {
        return await GroupApi.getStructure()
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