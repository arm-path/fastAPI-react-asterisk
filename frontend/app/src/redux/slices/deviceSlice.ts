import {BaseDetailSip} from './sipSlice'
import {BaseGroup} from './groupSlice'

export type BaseModel = {
    title: string,
}

export interface DetailModel extends BaseModel {
    id: string,
}

export type BaseDevice = {
    title: string
}

export interface DeviceInGroups extends BaseDevice {
    id: number
}

export interface ListItemsDevice extends DeviceInGroups {
    group_id: number
    model_id: number
    sip: string | null
    ip_address: string | null
    port: string | null
    model: DetailModel
    user: string | null,
    sn: string | null
}

export type BaseDetailDevice = Omit<ListItemsDevice, 'model'>

export type ListDevice = {
    items: ListItemsDevice[]
    total: number
    page: number
    size: number
    pages: number
}

export interface DetailDevice extends Omit<ListItemsDevice, 'sip'> {
    sip_id: string
    sip: BaseDetailSip
    model: DetailModel
    group: BaseGroup
}