import React, {ChangeEvent, useEffect, useState} from 'react'
import {Alert, Box, Button, Card, TextField, Typography} from '@mui/material'

import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks'
import {getAction, getTitle} from '../../../../../redux/utils'
import {sipCUDSelector, sipDetailSelector} from '../../../../../redux/selectors/sipSelector'
import {afterCUDSIPReducer, detailSip, updateSip} from '../../../../../redux/slices/sipSlice'


type PropsType = {
    id: number
    handleClose: () => void
    handleSuccessMessage: (msg: string) => void
    action: 'CREATE' | 'UPDATE' | 'DELETE'
}

const FormSip = ({id, action, handleClose, handleSuccessMessage}: PropsType) => {

    const [username, setUsername] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [passwordTouched, setPasswordTouched] = useState<boolean>(false)
    const [context, setContext] = useState<string>('testing')
    const [auth_type, setAuthType] = useState<string>('userpass')

    const form = useAppSelector(sipCUDSelector)
    const sip = useAppSelector(sipDetailSelector)
    const dispatch = useAppDispatch()


    useEffect(() => {
        dispatch(detailSip(id))
    }, [id, dispatch])

    useEffect(() => {
        if (sip.data && id) {
            setUsername(sip.data.username || '')
            setPassword(sip.data.password || '')
            setPasswordTouched(true)
            setAuthType(sip.data.auth_type || 'userpass')
            setContext(sip.data.endpoints[0].context || 'testing')
        }
    }, [sip.data, id])

    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        setPassword(e.currentTarget.value)
        if (!passwordTouched) setPasswordTouched(true)
    }

    const handleSubmit = (e: any) => {
        e.preventDefault()
        if (action === 'UPDATE') {
            //@ts-ignore
            dispatch(updateSip({id, password, auth_type, context}))
        }
    }

    if (form.status === 'success') {
        handleSuccessMessage(form.message)
        dispatch(afterCUDSIPReducer())
        handleClose()
    }


    return (
        <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
            <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                {getTitle(action, 'sip')}
            </Typography>

            {form.status === 'error' && <Alert severity='error'>{form.message}</Alert>}
            {form.status === 'success' && <Alert severity='success'>{form.message}</Alert>}

            <br/>

            <form onSubmit={handleSubmit}>

                <TextField
                    id='username'
                    name='username'
                    required
                    disabled={true}
                    value={username}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    }}
                    fullWidth={true}
                    size='small'
                    label='Sip'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />

                <TextField
                    id='password'
                    name='password'
                    required
                    error={passwordTouched && password === ''}
                    disabled={action === 'DELETE'}
                    value={password}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => handlePasswordChange(e)}
                    fullWidth={true}
                    size='small'
                    label='Пароль'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />

                <TextField
                    id='auth_type'
                    name='auth_type'
                    disabled={action === 'DELETE'}
                    value={auth_type}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setAuthType(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='Тип авторизации'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />
                <TextField
                    id='context'
                    name='context'
                    disabled={action === 'DELETE'}
                    value={context}
                    error={context !== 'testing'}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setContext(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='Контекст'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />

                <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                    <Button type='submit'
                            variant='outlined'
                            color={action === 'DELETE' ? 'error' : 'primary'}
                            loadingPosition='start'>
                        {getAction(action)}
                    </Button>
                </Box>
            </form>

        </Card>
    )
}


export default FormSip