import axios, {AxiosInstance, AxiosResponse} from 'axios'
import Cookies from 'js-cookie'
import {User} from '../redux/slices/userSlice';

const apiClient: AxiosInstance = axios.create({
    baseURL: `${process.env.REACT_APP_API_ENDPOINT}user`,
    withCredentials: true
})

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
    async create(username: string, group_id: number, email: string, phone: string, description: string) {
        try {
            let data: any = {username: username, group_id: group_id}
            if (email !== '') data['email'] = email
            if (phone !== '') data['phone'] = phone
            if (description !== '') data['description'] = description
            const response: AxiosResponse<User> = await apiClient.post(
                '/create/',
                data,
                {headers: {'Authorization': `Bearer ${Cookies.get('access_token')}`}}
            )
            return {success: 1, code: response.status, data: response.data}
        } catch (error: any) {
            return {success: 0, code: error.response.status, data: error.response.data}
        }
    }
}
