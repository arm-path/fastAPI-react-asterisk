import {createSlice, Slice} from '@reduxjs/toolkit'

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

type Group = {
    id: number
    title: string
    users: User[]
    devices: Device[]
    groups: Group[]
}

type StructureGroup = {
    id: number;
    title: string
    users: User[]
    devices: Device[]
    groups: Group[]
}

type InitialState = {
    structureGroups: StructureGroup[],
    loading: boolean,
}

const initialState: InitialState = {
    structureGroups: [],
    loading: true,

}


const groupSlice: Slice<InitialState> = createSlice({
    name: 'group',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getListGroup.pending, (state, action) => {
                state.loading = true
            })
            .addCase(getListGroup.fulfilled, (state, action) => {
                state.loading = false
                if (action.payload.code === 200) state.structureGroups = action.payload.data
            })
    }
})


export const getListGroup = createAppAsyncThunk(
    'group/list',
    async () => {
        return await GroupApi.getStructure()
    }
)


export default groupSlice.reducer