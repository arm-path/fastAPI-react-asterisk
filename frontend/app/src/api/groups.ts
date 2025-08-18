import axios, {AxiosInstance, AxiosResponse} from 'axios'
import Cookies from 'js-cookie'

import {BaseGroup} from '../redux/slices/groupSlice'
import {User} from '../redux/slices/userSlice';


const apiGroup: AxiosInstance = axios.create({
    baseURL: `${process.env.REACT_APP_API_ENDPOINT}group`,
    withCredentials: true
})


export const GroupApi = {
    async getStructure() {
        try {
            const response = await apiGroup.get(`/list`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async create(title: string, logical_address: number, group_id: number) {
        try {
            let data;
            if (group_id === 0) data = {title, logical_address}
            else data = {title, logical_address, group_id}

            const response: AxiosResponse<BaseGroup> = await apiGroup.post(
                `/create`,
                data,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async update(title: string, logical_address: number, group_id: number) {
        try {
            const response: AxiosResponse<User> = await apiGroup.put(
                `/update/${group_id}`, {title, logical_address},
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async delete(group_id: number) {
        try {
            const response = await apiGroup.delete(
                `/delete/${group_id}`,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    }
}

