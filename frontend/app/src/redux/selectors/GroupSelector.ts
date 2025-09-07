import {RootState} from '../store'

export const listGroupSelector = (state: RootState) => state.groups.list

export const loadingGroupSelector = (state: RootState) => state.groups.loading

export const entitiesGroupSelector = (state: RootState) => state.groups.entities

export const formGroupSelector = (state: RootState) => state.groups.CUDGroup

export const groupActionSelector = (state: RootState) => state.groups.CUDGroup.action