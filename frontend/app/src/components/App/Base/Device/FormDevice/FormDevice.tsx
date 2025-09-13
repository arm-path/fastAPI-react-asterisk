import React, {ChangeEvent, useEffect, useState} from 'react'
import validator from 'validator'
import {Alert, Box, Button, Card, InputLabel, TextField, Typography} from '@mui/material'
import FormControl from '@mui/material/FormControl'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks'
import {getAction, getTitle} from '../../../../../redux/utils'
import FormChooseGroup from '../../Group/FormChooseGroup/FormChooseGroup'
import {
    deviceCUDSelector,
    deviceDetailSelector,
    modelDeviceSelector
} from '../../../../../redux/selectors/deviceSelector'
import {
    afterCUDDeviceReducer,
    createDevice,
    deleteDevice,
    detailDevice,
    DetailModel,
    updateDevice
} from '../../../../../redux/slices/deviceSlice'


type PropsType = {
    id?: number
    createByGroup?: ChoicesGroup[]
    handleClose: () => void
    handleSuccessMessage: (msg: string) => void
    action: 'CREATE' | 'UPDATE' | 'DELETE'
}

export type ChoicesGroup = {
    id: number;
    title: string;
};

const FormDevice = ({id, createByGroup, action, handleClose, handleSuccessMessage}: PropsType) => {

    const [title, setTitle] = useState<string>('')
    const [model_id, setModelId] = useState<number>(0)
    const [models, setModels] = useState<DetailModel[]>([])
    const [titleTouched, setTitleTouched] = useState<boolean>(false)
    const [ip_address, setIpAddress] = useState<string>('')
    const [port, setPort] = useState<string>('')
    const [user, setUser] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [sn, setSn] = useState<string>('')
    const [groups, setGroups] = useState<ChoicesGroup[]>([])

    const form = useAppSelector(deviceCUDSelector)
    const device = useAppSelector(deviceDetailSelector)
    const model = useAppSelector(modelDeviceSelector)
    const dispatch = useAppDispatch()

    useEffect(() => {
        setModels(model.items)
        if (createByGroup) setGroups(createByGroup)
    }, []);

    useEffect(() => {
        if (id) dispatch(detailDevice(id))
    }, [id, dispatch])

    useEffect(() => {
        if (device.data && id) {
            setTitle(device.data.title || '')
            setTitleTouched(true)
            setIpAddress(device.data.ip_address || '')
            setPort(device.data.port || '')
            setUser(device.data.user || '')
            setUser(device.data.password || '')
            setUser(device.data.sn || '')
            setModelId(device.data.model.id || 0)
            setGroups([device.data.group])
        }
    }, [device.data, id])

    const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setTitle(e.currentTarget.value)
        if (!titleTouched) setTitleTouched(true)
    }

    const handleSubmit = (e: any) => {
        e.preventDefault()
        if (action === 'CREATE' && groups.length > 0) {
            dispatch(createDevice({
                title, model_id, user, password, ip_address, port, sn, group_id: groups[0].id
            }))


        }
        if (action === 'UPDATE' && id && groups.length > 0) {
            dispatch(updateDevice({
                id, title, model_id, user, password, ip_address, port, sn, group_id: groups[0].id
            }))

        }
        if (action === 'DELETE' && id) {
            dispatch(deleteDevice(id))
        }

    }
    if (form.status === 'success') {
        handleSuccessMessage(form.message)
        dispatch(afterCUDDeviceReducer())
        handleClose()
    }


    return (
        <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
            <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                {getTitle(action, 'устройства')}
            </Typography>

            {form.status === 'error' && <Alert severity='error'>{form.message}</Alert>}
            {form.status === 'success' && <Alert severity='success'>{form.message}</Alert>}

            <br/>

            <form onSubmit={handleSubmit}>

                <TextField
                    id='title'
                    name='title'
                    required
                    error={titleTouched && title === ''}
                    disabled={action === 'DELETE'}
                    value={title}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => handleTitleChange(e)}
                    fullWidth={true}
                    size='small'
                    label='Название'
                    variant='outlined'
                />
                <FormControl fullWidth size='small' sx={{marginTop: 2}}>
                    <InputLabel id='model-label'>Модель</InputLabel>
                    <Select
                        labelId='model-label'
                        id='model'
                        value={model_id}
                        label='Модель'
                        onChange={(e) => setModelId(e.target.value)}
                        MenuProps={{disablePortal: true,}}
                    >
                        {models.map((model) => (
                            <MenuItem value={model.id}>{model.title}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormChooseGroup groups={groups} setGroups={setGroups} isOnly={true}/>

                <TextField
                    id='ip_address'
                    name='ip_address'
                    disabled={action === 'DELETE'}
                    value={ip_address}
                    error={ip_address !== '' && !validator.isIP(ip_address)}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setIpAddress(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='IP Адрес'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />
                <TextField
                    id='port'
                    name='port'
                    disabled={action === 'DELETE'}
                    value={port}
                    error={port !== '' && !validator.isPort(port)}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPort(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='Порт'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />
                <TextField
                    id='user'
                    name='user'
                    disabled={action === 'DELETE'}
                    value={user}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setUser(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='Пользователь'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />
                <TextField
                    id='password'
                    name='password'
                    type='password'
                    disabled={action === 'DELETE'}
                    value={password}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='Пароль'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />
                {id ?
                    <>
                        <TextField
                            id='sip'
                            name='sip'
                            disabled={true}
                            value={device.data?.sip.username}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            }}
                            fullWidth={true}
                            size='small'
                            label='SIP'
                            variant='outlined'
                            sx={{marginTop: 2}}
                        />

                        <TextField
                            id='sip_password'
                            name='sip_password'
                            disabled={true}
                            value={device.data?.sip.password}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            }}
                            fullWidth={true}
                            size='small'
                            label='SIP пароль'
                            variant='outlined'
                            sx={{marginTop: 2}}
                        />
                    </>
                    : ''}
                <TextField
                    id='sn'
                    name='sn'
                    disabled={action === 'DELETE'}
                    value={sn}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setSn(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='Серийный номер'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />


                <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                    <Button type='submit'
                            variant='outlined'
                            color={action === 'DELETE' ? 'error' : 'primary'}
                            loadingPosition='start'
                            disabled={
                                !((title !== '')
                                    && (groups.length == 1)
                                    && (model_id > 0)
                                    && (!ip_address || validator.isIP(ip_address))
                                    && (!port || validator.isPort(port))
                                )

                            }>
                        {getAction(action)}
                    </Button>
                </Box>
            </form>

        </Card>
    )
}


export default FormDevice