import React, {useState} from 'react'
import {Alert, Box, Button, Card, TextField, Typography} from '@mui/material'

import classes from './../Auth.module.css'
import {UserAPI} from '../../../../api/user'
import {emailOrPhoneValidator} from '../../../../services/validators'


const Registration = () => {
    const [value, setValue] = useState('')
    const [loading, setLoading] = useState(false)
    const [typeAlert, setTypeAlert] = React.useState<"success" | "info" | "warning" | "error" | undefined>(undefined)
    const [alert, setAlert] = React.useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (emailOrPhoneValidator(value)) {
            setLoading(true)
            const response = await UserAPI.registration(value)
            if (response.success) {
                setTypeAlert('success')
                setAlert('Confirmation sent to email.')
            } else {
                setTypeAlert('error')
                if (response.code === 422)
                    setAlert(`${response.data.detail[0].loc[1]}: ${response.data.detail[0].msg}`)
                else if (response.code > 400 && response.code < 500)
                    setAlert(response.data.detail.msg)
                else
                    setAlert('Server error occurred.')
            }
            setLoading(false)
        }
    }

    return (
        <div className={classes.container}>
            <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
                <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                    Регистрация
                </Typography>

                {typeAlert ? <Alert severity={typeAlert} sx={{marginBottom: 3}}>{alert}</Alert> : ''}

                <form onSubmit={handleSubmit}>
                    <TextField
                        id='emailOrPhone'
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        disabled={loading}
                        error={!emailOrPhoneValidator(value) && value.length > 0}
                        fullWidth={true}
                        size='small'
                        label='Email or phone'
                        variant='outlined'
                    />
                    <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 1}}>
                        <Button type='submit'
                                variant='outlined'
                                disabled={!emailOrPhoneValidator(value)}
                                loading={loading}
                                loadingPosition="start">
                            Регистрация
                        </Button>
                    </Box>
                </form>
            </Card>
        </div>
    )
}


export default Registration;