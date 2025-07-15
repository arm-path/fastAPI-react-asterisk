import {createSlice, Slice} from '@reduxjs/toolkit'


type initialState = {
    title: string
    logo: string
    homeUrl: string
}

const initialState = {
    title: 'Система СКУД',
    logo: '',
    homeUrl: '/'
}


const appSlice: Slice<initialState> = createSlice({
    name: 'navigation',
    initialState,
    reducers: {}
})


export default appSlice.reducer