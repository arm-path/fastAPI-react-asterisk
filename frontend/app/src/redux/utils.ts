import {createAsyncThunk} from '@reduxjs/toolkit'
import type {AppDispatch, RootState} from './store'

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
    state: RootState
    dispatch: AppDispatch
}>()

export const getTitle = (action: 'CREATE' | 'UPDATE' | 'DELETE', object: string) => {
    switch (action) {
        case 'CREATE':
            return `Добавление ${object}`
        case 'UPDATE':
            return `Изменение ${object}`
        case 'DELETE':
            return `Удаление ${object}`
        default:
            return ''
    }
}

export const getAction = (action: 'CREATE' | 'UPDATE' | 'DELETE') => {
    switch (action) {
        case 'CREATE':
            return 'Добавить'
        case 'UPDATE':
            return 'Изменить'
        case 'DELETE':
            return 'Удалить'
        default:
            return ''
    }
}