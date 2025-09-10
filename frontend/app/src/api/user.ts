import axios, {AxiosInstance, AxiosResponse} from 'axios'
import Cookies from 'js-cookie'
import {DetailUser, ResponseUserListType} from '../redux/slices/userSlice';

const apiClient: AxiosInstance = axios.create({
    baseURL: `${process.env.REACT_APP_API_ENDPOINT}user`,
    withCredentials: true
})


type CreateAndUpdateDataType = {
    username: string
    is_installer: boolean
    group_id: number[]
    email?: string
    phone?: string
};

export const UserAPI = {
    async registration(email: string) {
        try {
            const response = await apiClient.post(`/registration/`, {email});
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async authenticate(username: string, password: string) {
        try {
            const response = await apiClient.post(
                `/authentication/`,
                {username, password},
                {headers: {'Content-Type': 'application/x-www-form-urlencoded'}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },
    async activation(token: string, password1: string, password2: string) {
        try {
            const response = await apiClient.post(
                `/activation/user/${token}`,
                {password1, password2}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async list(page: number = 1) {
        try {
            const response: AxiosResponse<ResponseUserListType> = await apiClient.get(
                `/list/?page=${page}`,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async detail(id: number) {
        try {
            const response: AxiosResponse<DetailUser> = await apiClient.get(
                `/detail/${id}`,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async create(username: string, group_ids: number[], email: string, phone: string, is_installer: boolean) {
        try {
            const data: CreateAndUpdateDataType = {
                username: username,
                is_installer: is_installer,
                group_id: group_ids,
                ...(email !== '' && {email}),
                ...(phone !== '' && {phone}),
            }
            const response: AxiosResponse<DetailUser> = await apiClient.post(
                '/create/',
                data,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    },

    async update(id: number, username: string, group_ids: number[], email: string, phone: string, is_installer: boolean) {
        try {
            const data: CreateAndUpdateDataType = {
                username: username,
                is_installer: is_installer,
                group_id: group_ids,
                ...(email !== '' && {email}),
                ...(phone !== '' && {phone}),
            }
            const response: AxiosResponse<DetailUser> = await apiClient.put(
                `/update/${id}`,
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
            const response: AxiosResponse<null> = await apiClient.delete(`/delete/${id}`)
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }

    }
}
