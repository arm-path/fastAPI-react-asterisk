import axios, {AxiosInstance, AxiosResponse} from 'axios'
import Cookies from 'js-cookie'

import {AuthSip, ListAuthSip, SipUpdateData} from '../redux/slices/sipSlice'


const apiSIP: AxiosInstance = axios.create({
    baseURL: `${process.env.REACT_APP_API_ENDPOINT}asterisk/sip`,
    withCredentials: true
})


export const SipApi = {
    async list(page: number) {
        try {
            const response: AxiosResponse<ListAuthSip> = await apiSIP.get(`/list/?page=${page}`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async detail(id: number) {
        try {
            const response: AxiosResponse<AuthSip> = await apiSIP.get(`/detail/${id}`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async update({id, password, auth_type, context}: SipUpdateData) {
        try {
            const data = {
                password: password,
                ...(auth_type !== null && {auth_type}),
                ...(context !== null && {context}),
            }
            const response: AxiosResponse<AuthSip> = await apiSIP.put(
                `/update/${id}/`,
                data,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    }
}