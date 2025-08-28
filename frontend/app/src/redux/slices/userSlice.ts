import {createSlice, PayloadAction} from '@reduxjs/toolkit'

import {createAppAsyncThunk} from '../utils'
import {UserAPI} from '../../api/user'


export type BaseUser = {
    username: string
    email: string
    phone: string
}

export interface UserInGroups extends BaseUser {
    id: number
}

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

export interface DetailUser extends User {
    is_installer: boolean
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

type Detail = {
    loading: boolean,
    error: string,
    data: DetailUser | null
}


type InitialState = {
    detail: Detail
    CUD: CUD
}


const initialState: InitialState = {

    detail: {
        loading: false,
        error: '',
        data: null
    },

    CUD: {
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
    reducers: {
        clearDetailUserReducer: (state: InitialState, action: PayloadAction) => {
            state.detail.data = null
        }
    },
    extraReducers: builder => {
        builder.addCase(createUser.pending, (state, action) => {
            state.CUD.loading = true
        })
        builder.addCase(createUser.fulfilled, (state, action) => {
            state.CUD.loading = false
            if (action.payload.code === 422) {
                state.CUD.error = action.payload.data.detail[0].msg
                state.CUD.success = {
                    message: '',
                    user: null,
                    done: false
                }
            } else if (action.payload.code === 409) {
                if (action.payload.data.detail.detail[0] === 1062) {
                    state.CUD.error = action.payload.data.detail.detail[1]
                    state.CUD.success = {
                        message: '',
                        user: null,
                        done: false
                    }
                }

            } else if (action.payload.code === 200) {
                state.CUD.error = ''
                state.CUD.success = {
                    message: 'User successfully created!',
                    user: action.payload.data,
                    done: true
                }
            } else {
                state.CUD.error = 'Fatal error!'
                state.CUD.success = {
                    message: '',
                    user: null,
                    done: false
                }
            }
        })
        builder.addCase(updateUser.pending, (state, action) => {
            state.CUD.loading = true
        })
        builder.addCase(updateUser.fulfilled, (state, action) => {
            state.CUD.loading = false
            if (action.payload.code === 422) {
                state.CUD.error = action.payload.data.detail[0].msg
                state.CUD.success = {
                    message: '',
                    user: null,
                    done: false
                }
            } else if (action.payload.code === 409) {
                // @ts-ignore
                if (typeof action.payload.data.detail.detail === Array) {
                    if (action.payload.data.detail.detail[0] === 1062) {
                        state.CUD.error = action.payload.data.detail.detail[1]
                        state.CUD.success = {
                            message: '',
                            user: null,
                            done: false
                        }
                    }
                } else {
                    state.CUD.error = action.payload.data.detail.msg
                    state.CUD.success = {
                        message: '',
                        user: null,
                        done: false
                    }
                }


            } else if (action.payload.code === 200) {
                state.CUD.error = ''
                state.CUD.success = {
                    message: 'User successfully updated!',
                    user: action.payload.data,
                    done: true
                }
            } else {
                state.CUD.error = 'Fatal error!'
                state.CUD.success = {
                    message: '',
                    user: null,
                    done: false
                }
            }
        })
        builder.addCase(detailUser.pending, (state, action) => {
            state.detail.loading = true
        })
        builder.addCase(detailUser.fulfilled, (state, action) => {
            state.detail.loading = false
            console.log(action.payload)
            if (action.payload.code === 200) {
                state.detail.error = ''
                state.detail.data = action.payload.data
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

interface UpdateUser extends CreateUser {
    user_id: number
    is_installer: boolean
}

export const detailUser = createAppAsyncThunk(
    'detailUser',
    async (id: number) => {
        return await UserAPI.detail(id)
    }
)

export const createUser = createAppAsyncThunk(
    'createUser',
    async (data: CreateUser) => {
        return await UserAPI.create(
            data.username,
            data.group_id,
            data.email,
            data.phone,
            data.description
        )
    }
)

export const updateUser = createAppAsyncThunk(
    'updateUser',
    async (data: UpdateUser) => {
        return await UserAPI.update(data.user_id,
            data.username,
            data.group_id,
            data.email,
            data.phone,
            data.description,
            data.is_installer
        )
    }
)


export default UserSlice.reducer

export const {clearDetailUserReducer,} = UserSlice.actions