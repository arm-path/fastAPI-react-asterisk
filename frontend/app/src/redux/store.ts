import {configureStore} from '@reduxjs/toolkit'

import appSlice from './slices/appSlice'
import groupSlice from './slices/groupSlice'
import userSlice from './slices/userSlice'
import deviceSlice from './slices/deviceSlice'
import sipSlice from './slices/sipSlice'

export const store = configureStore({
    reducer: {
        app: appSlice,
        groups: groupSlice,
        user: userSlice,
        devices: deviceSlice,
        sip: sipSlice,
    }
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type Store = typeof store