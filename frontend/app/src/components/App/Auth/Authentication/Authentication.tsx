import React, {FormEvent} from 'react'
import {Alert, Box, Button, Card, TextField, Typography} from '@mui/material'
import {emailOrPhoneValidator} from '../../../../services/validators'
import Cookies from 'js-cookie'

import classes from '../Auth.module.css'
import {UserAPI} from '../../../../api/user'


const Authentication = () => {

    const [username, setUsername] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [loading, setLoading] = React.useState<boolean>(false)
    const [typeAlert, setTypeAlert] = React.useState<"success" | "info" | "warning" | "error" | undefined>(undefined)
    const [alert, setAlert] = React.useState('')

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        const response = await UserAPI.authenticate(username, password)
        if (response.success) {
            setTypeAlert('success')
            setAlert('Authorization completed.')
            Cookies.set('access_token', response.data.access_token)
        } else {
            setTypeAlert('error')
            if (response.code === 401)
                setAlert(response.data.detail.msg)
            else if (response.code === 422)
                setAlert(`${response.data.detail[0].loc[1]}: ${response.data.detail[0].msg}`)
            else
                setAlert('Server error occurred.')
        }
        setLoading(false)
    }

    return (
        <div className={classes.container}>
            <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
                <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                    Авторизация
                </Typography>

                {typeAlert ? <Alert severity={typeAlert} sx={{marginBottom: 3}}>{alert}</Alert> : ''}

                <form onSubmit={handleSubmit}>
                    <TextField
                        id='emailOrPhone'
                        name='username'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={loading}
                        error={!emailOrPhoneValidator(username) && username.length > 0}
                        fullWidth={true}
                        size='small'
                        label='Email or phone'
                        variant='outlined'
                    />
                    <TextField
                        id='password'
                        name='password'
                        type='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                        fullWidth={true}
                        size='small'
                        label='password'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />
                    <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                        <Button type='submit'
                                variant='outlined'
                                disabled={!(emailOrPhoneValidator(username) && password.length !== 0)}
                                loading={loading}
                                loadingPosition="start">
                            Войти
                        </Button>
                    </Box>
                </form>
            </Card>
        </div>
    )
}


export default Authentication