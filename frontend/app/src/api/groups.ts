import axios, {AxiosInstance, AxiosResponse} from 'axios'
import Cookies from 'js-cookie'

import {BaseGroup, DetailGroup} from '../redux/slices/groupSlice'


const apiGroup: AxiosInstance = axios.create({
    baseURL: `${process.env.REACT_APP_API_ENDPOINT}group`,
    withCredentials: true
})


export const GroupApi = {
    async list() {
        try {
            const response: AxiosResponse<Array<BaseGroup>> = await apiGroup.get(`/list`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async detail(group_id: number) {
        try {
            const response: AxiosResponse<Array<DetailGroup>> = await apiGroup.get(`/detail/${group_id}`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async create(title: string, logical_address: number, group_id: number) {
        try {
            const response: AxiosResponse<BaseGroup> = await apiGroup.post(
                `/create`,
                (group_id === 0) ? {title, logical_address} : {title, logical_address, group_id},
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async update(title: string, logical_address: number, group_id: number) {
        try {
            const response: AxiosResponse<BaseGroup> = await apiGroup.put(
                `/update/${group_id}`,
                {title, logical_address},
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async delete(group_id: number) {
        try {
            const response: AxiosResponse<BaseGroup> = await apiGroup.delete(
                `/delete/${group_id}`,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    }
}

