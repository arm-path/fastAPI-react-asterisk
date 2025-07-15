import {configureStore} from '@reduxjs/toolkit'

import appSlice from './slices/appSlice'
import groupSlice from './slices/groupSlice'

export const store = configureStore({
    reducer: {
        app: appSlice,
        groups: groupSlice
    }
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type Store = typeof store