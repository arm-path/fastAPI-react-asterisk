import axios, {AxiosInstance} from 'axios'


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
    }
}