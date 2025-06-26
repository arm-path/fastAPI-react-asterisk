import React from 'react'
import {useParams} from 'react-router'

import classes from '../Auth.module.css'
import {Alert, Box, Button, Card, TextField, Typography} from '@mui/material'
import {passwordValidator} from '../../../../services/validators'
import {UserAPI} from '../../../../api/user';


const Activation = () => {
    let {token} = useParams()

    const [password1, setPassword1] = React.useState('')
    const [password2, setPassword2] = React.useState('')
    const [loading, setLoading] = React.useState<boolean>(false)
    const [typeAlert, setTypeAlert] = React.useState<"success" | "info" | "warning" | "error" | undefined>(undefined)
    const [alert, setAlert] = React.useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        if (token) {
            const response = await UserAPI.activation(token, password1, password2)
            if (response.success) {
                setTypeAlert('success')
                setAlert('Activation completed.')
            } else {
                setTypeAlert('error')
                if (response.code === 422)
                    setAlert(`${response.data.detail[0].loc[1]}: ${response.data.detail[0].msg}`)
                else if (response.code > 400 && response.code < 500)
                    setAlert(response.data.detail.msg)
                else
                    setAlert('Server error occurred.')
            }
        }

        setLoading(false)
    }

    return (
        <div className={classes.container}>
            <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
                <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                    Создание учетной записи
                </Typography>

                {typeAlert ? <Alert severity={typeAlert} sx={{marginBottom: 3}}>{alert}</Alert> : ''}

                <form onSubmit={handleSubmit}>
                    <TextField
                        id='password1'
                        name='password1'
                        type='password'
                        value={password1}
                        onChange={(e) => setPassword1(e.target.value)}
                        disabled={loading}
                        error={!passwordValidator(password1) && password1.length > 0}
                        fullWidth={true}
                        size='small'
                        label='password 1'
                        variant='outlined'
                    />
                    {!passwordValidator(password1) && password1.length > 0
                        ?
                        <div className={classes.help}>
                            <small className={classes.passwordHelpText}>
                                Не должен быть меньше 8 символов. <br/>
                                Содержать хотя бы одну большую букву. <br/>
                                Содержать хотя бы одну маленькую букву.<br/>
                                Содержать хотя бы одну цифру.<br/>
                                Содержать хотя бы один спецсимвол.<br/>
                            </small>
                        </div> : ''}

                    <TextField
                        id='password2'
                        name='password2'
                        type='password'
                        value={password2}
                        onChange={(e) => setPassword2(e.target.value)}
                        disabled={loading}
                        fullWidth={true}
                        size='small'
                        label='password 2'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />
                    <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                        <Button type='submit'
                                variant='outlined'
                                disabled={!passwordValidator(password1) || password1 !== password2}
                                loading={loading}
                                loadingPosition="start">
                            Создать
                        </Button>
                    </Box>
                </form>
            </Card>
        </div>
    )
}


export default Activation