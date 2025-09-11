import axios, {AxiosInstance, AxiosResponse} from 'axios'
import Cookies from 'js-cookie'

import {
    BaseDetailDevice,
    CreateDeviceDataType,
    DetailDevice, DetailModel,
    ListDevice,
    UpdateDeviceDataType
} from '../redux/slices/deviceSlice'


const apiDevice: AxiosInstance = axios.create({
    baseURL: `${process.env.REACT_APP_API_ENDPOINT}device`,
    withCredentials: true
})

type CreateAndUpdateDataType = {
    title: string
    group_id: number
    model_id: number
    ip_address?: string | null
    port?: string | null
    user?: string | null
    password?: string | null
    sn?: string | null
}


export const DeviceApi = {
    async list(
        page: number,
    ) {
        try {
            const response: AxiosResponse<ListDevice> = await apiDevice.get(`/list/?page=${page}`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async detail(id: number) {
        try {
            const response: AxiosResponse<DetailDevice> = await apiDevice.get(`/detail/${id}`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async create({title, group_id, model_id, ip_address, port, user, password, sn}: CreateDeviceDataType) {
        try {
            const data: CreateAndUpdateDataType = (
                DeviceApi.getCreateAndUpdateData(title, group_id, model_id, ip_address, port, user, password, sn)
            )
            const response: AxiosResponse<BaseDetailDevice> = await apiDevice.post(
                '/create/',
                data,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async update({id, title, group_id, model_id, ip_address, port, user, password, sn}: UpdateDeviceDataType) {
        try {
            const data: CreateAndUpdateDataType = (
                DeviceApi.getCreateAndUpdateData(title, group_id, model_id, ip_address, port, user, password, sn)
            )

            const response: AxiosResponse<BaseDetailDevice> = await apiDevice.put(
                `/update/${id}/`,
                data,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async delete(id: number) {
        try {
            const response: AxiosResponse<null> = await apiDevice.delete(`/delete/${id}`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    getCreateAndUpdateData(title: string,
                           group_id: number,
                           model_id: number,
                           ip_address: string | null,
                           port: string | null,
                           user: string | null,
                           password: string | null,
                           sn: string | null) {
        return {
            title,
            group_id,
            model_id,
            ...(ip_address !== '' && {ip_address}),
            ...(port !== '' && {port}),
            ...(user !== '' && {user}),
            ...(password !== '' && {password}),
            ...(sn !== '' && {sn}),
        }
    }
}

export const modelDeviceApi = {
    async list() {
        try {
            const response: AxiosResponse<DetailModel[]> = await apiDevice.get('/model/list/')
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    }
}