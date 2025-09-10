import {createSlice, PayloadAction} from '@reduxjs/toolkit'

import {createAppAsyncThunk} from '../utils'
import {UserAPI} from '../../api/user'
import {BaseGroup} from './groupSlice'
import {BaseDetailSip} from './sipSlice'


export type BaseUser = {
    username: string
    email: string
    phone: string
}

export interface BaseDetailUser extends BaseUser {
    id: number
    is_active: boolean
    is_installer: boolean
}

export interface CreateUser extends BaseUser {
    groups: number[]
    is_installer: boolean
}

export interface UpdateUser extends CreateUser {
    id: number
}

export type UserInGroups = Omit<BaseDetailUser, 'is_installer'>

export interface DetailUser extends BaseDetailUser {
    groups: BaseGroup[]
    sip: BaseDetailSip | null
}

type DetailShowUser = {
    loading: boolean
    error: string
    data: DetailUser | null
}

export type ResponseUserListType = {
    items: BaseDetailUser[]
    total: number
    page: number
    size: number
    pages: number
}

type CUDUser = {
    loading: boolean
    status: 'error' | 'success' | 'warning' | 'waiting'
    action: 'create' | 'update' | 'delete' | null
    message: string
    detail: BaseDetailUser | null
}

export type ListUserType = {
    items: BaseDetailUser[]
    loading: boolean
    total: number
    page: number
    size: number
    pages: number
}


type InitialState = {
    list: ListUserType
    detail: DetailShowUser
    CUDUser: CUDUser
}


const initialState: InitialState = {
    list: {
        items: [],
        loading: false,
        total: 1,
        page: 1,
        size: 50,
        pages: 1,
    },

    detail: {
        loading: false,
        error: '',
        data: null
    },

    CUDUser: {
        loading: false,
        status: 'waiting',
        action: null,
        message: '',
        detail: null
    }
}


const UserSlice = createSlice({
    name: 'user',
    initialState: initialState,
    reducers: {
        afterCUDUserReducer: (state: InitialState, action: PayloadAction) => {
            state.CUDUser = {
                loading: false,
                status: 'waiting',
                action: null,
                message: '',
                detail: null
            }
        }
    },
    extraReducers: builder => {
        builder.addCase(createUser.pending, (state) => {
            state.CUDUser.loading = true
        })
        builder.addCase(createUser.fulfilled, (state, action) => {
            state.CUDUser.loading = false
            state.CUDUser.action = 'create'
            if (action.payload.code === 422) {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'error',
                    message: action.payload.data.detail[0].msg
                }
            } else if (action.payload.code === 409) {
                if (action.payload.data.detail.detail[0] === 1062) {
                    state.CUDUser = {
                        ...state.CUDUser,
                        status: 'error',
                        message: action.payload.data.detail.detail[1]
                    }
                }

            } else if (action.payload.code === 200) {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'success',
                    message: 'User successfully created'
                }
                state.list.items.push(action.payload.data)

            } else {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'error',
                    message: 'Fatal error!'
                }
            }
        })
        builder.addCase(updateUser.pending, (state) => {
            state.CUDUser.loading = true
        })
        builder.addCase(updateUser.fulfilled, (state, action) => {
            state.CUDUser.loading = false
            state.CUDUser.action = 'update'
            if (action.payload.code === 422) {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'error',
                    message: action.payload.data.detail[0].msg
                }
            } else if (action.payload.code === 409) {
                // @ts-ignore
                if (typeof action.payload.data.detail.detail === Array) {
                    if (action.payload.data.detail.detail[0] === 1062) {
                        state.CUDUser = {
                            ...state.CUDUser,
                            status: 'error',
                            message: action.payload.data.detail.detail[1]
                        }
                    }
                } else {
                    state.CUDUser = {
                        ...state.CUDUser,
                        status: 'error',
                        message: action.payload.data.detail.msg
                    }
                }


            } else if (action.payload.code === 200) {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'success',
                    message: 'User successfully updated'
                }
                let listItems = state.list.items.filter(
                    (item: BaseDetailUser) => action.payload.data.id !== item.id
                )
                listItems.push(action.payload.data)
                state.list.items = listItems
            } else {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'error',
                    message: 'Fatal error!'
                }
            }
        })
        builder.addCase(listUser.pending, (state) => {
            state.list.loading = true
        })
        builder.addCase(listUser.fulfilled, (state, action) => {
            state.list.loading = false
            if (action.payload.code === 200) {
                state.list = {
                    ...state.list.items,
                    ...action.payload.data
                }
            }
        })
        builder.addCase(detailUser.pending, (state, action) => {
            state.detail.loading = true
        })
        builder.addCase(detailUser.fulfilled, (state, action) => {
            state.detail.loading = false
            if (action.payload.code === 200) {
                state.detail.error = ''
                state.detail.data = action.payload.data
            }
        })
        builder.addCase(deleteUser.pending, (state, action) => {
            state.CUDUser.loading = true
            state.CUDUser.action = 'delete'
        })
        builder.addCase(deleteUser.fulfilled, (state, action) => {
            if (action.payload.code === 200 || action.payload.code == 204) {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'success',
                    message: 'User successfully deleted'
                }
                state.list.items = state.list.items.filter(item => state.detail.data?.id !== item.id)

            } else {
                state.CUDUser = {
                    ...state.CUDUser,
                    status: 'error',
                    message: 'Fatal error!'
                }
            }
        })
    }
})

export const listUser = createAppAsyncThunk(
    'listUser',
    async (page: number = 1) => {
        return UserAPI.list(page)
    }
)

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
            data.groups,
            data.email,
            data.phone,
            data.is_installer
        )
    }
)

export const updateUser = createAppAsyncThunk(
    'updateUser',
    async (data: UpdateUser) => {
        return await UserAPI.update(
            data.id,
            data.username,
            data.groups,
            data.email,
            data.phone,
            data.is_installer
        )
    }
)


export const deleteUser = createAppAsyncThunk(
    'deleteUser',
    async (id: number) => {
        return UserAPI.delete(id)
    }
)


export default UserSlice.reducer

export const {afterCUDUserReducer,} = UserSlice.actions