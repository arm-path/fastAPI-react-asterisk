import {createSlice} from '@reduxjs/toolkit'

import {createAppAsyncThunk} from '../utils'
import {UserAPI} from '../../api/user'


export type User = {
    id: number,
    username: string,
    email: string,
    phone: string,
    description: string,
    group_id: number,
    sip: string,
    is_active: boolean
}

type CUD = {
    loading: boolean,
    error: string,
    success: {
        message: string,
        user: User | null
        done: boolean,
    }
}


type InitialState = {
    CUDUser: CUD
}


const initialState: InitialState = {
    CUDUser: {
        loading: false,
        error: '',
        success: {
            message: '',
            user: null,
            done: false
        }
    }
}


const UserSlice = createSlice({
    name: 'user',
    initialState: initialState,
    reducers: {},
    extraReducers: builder => {
        builder.addCase(createUser.pending, (state, action) => {
            state.CUDUser.loading = true
        })
        builder.addCase(createUser.fulfilled, (state, action) => {
            state.CUDUser.loading = false
            if (action.payload.code === 422) {
                state.CUDUser.error = action.payload.data.detail[0].msg
                state.CUDUser.success = {
                    message: '',
                    user: null,
                    done: false
                }
            } else if (action.payload.code === 409) {
                if (action.payload.data.detail.detail[0] === 1062) {
                    state.CUDUser.error = action.payload.data.detail.detail[1]
                    state.CUDUser.success = {
                        message: '',
                        user: null,
                        done: false
                    }
                }

            } else if (action.payload.code === 200) {
                state.CUDUser.error = ''
                state.CUDUser.success = {
                    message: 'User successfully created!',
                    user: action.payload.data,
                    done: true
                }
            } else {
                state.CUDUser.error = 'Fatal error!'
                state.CUDUser.success = {
                    message: '',
                    user: null,
                    done: false
                }
                console.log(action.payload)
            }
        })
    }
})


type CreateUser = {
    username: string,
    email: string,
    phone: string,
    description: string,
    group_id: number,
}

export const createUser = createAppAsyncThunk(
    'createUser',
    async (data: CreateUser) => {
        return await UserAPI.create(data.username, data.group_id, data.email, data.phone, data.description)
    }
)


export default UserSlice.reducer