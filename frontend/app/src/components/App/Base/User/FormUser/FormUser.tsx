import React, {ChangeEvent, useState} from 'react'
import {Alert, Box, Button, Card, LinearProgress, TextField, Typography} from '@mui/material'

import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks'
import {createUser, updateUser} from '../../../../../redux/slices/userSlice'
import {userDetailSelector, userFormSelector} from '../../../../../redux/selectors'


type PropsType = {
    username: string
    group_id: number
    email: string
    phone: string
    description: string
    action: 'ADD' | 'UPDATE' | 'DELETE'
}


const FormUser = (props: PropsType) => {

    const [username, setUsername] = useState<string>(props.username)
    const [group_id, setGroupId] = useState<number>(props.group_id)
    const [email, setEmail] = useState<string>(props.email)
    const [phone, setPhone] = useState<string>(props.phone)
    const [description, setDescription] = useState<string>(props.description)
    const [errorMessage, setErrorMessage] = useState<string | ''>('')
    const [loading, setLoading] = useState(true)

    const dispatch = useAppDispatch()

    const userForm = useAppSelector(userFormSelector)
    const detail = useAppSelector(userDetailSelector)

    if (props.action === 'UPDATE' && detail.data && loading) {
        setUsername(detail.data.username)
        setGroupId(detail.data.group_id)
        setEmail(detail.data.email)
        setPhone(detail.data.phone)
        setDescription(detail.data.description)
        setLoading(false)
    }


    const handleSubmit = (e: any) => {
        e.preventDefault()
        if (props.action === 'ADD') {
            if (username === '') {
                setErrorMessage('Empty username field')
            } else {
                setErrorMessage('')
                dispatch(createUser({username, email, phone, description, group_id}))
            }

        }
        if (props.action === 'UPDATE' && detail.data) {
            if (username === '') {
                setErrorMessage('Empty username field')
            } else {
                setErrorMessage('')
                dispatch(updateUser(
                    {user_id: detail.data.id, username, email, phone, description, group_id, is_installer: false}
                ))
            }
        }
        if (props.action === 'DELETE') {

        }
    }


    return (
        <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
            <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                {props.action === 'ADD' ? 'Добавление пользователя'
                    : props.action === 'UPDATE' ? `Изменение пользователя "${props.username}"`
                        : props.action === 'DELETE' ? `Удаление пользователя "${props.username}"` : ''
                }
            </Typography>

            {userForm.error && <Alert severity='error'>{userForm.error}</Alert>}
            {errorMessage && <Alert severity='error'>{errorMessage}</Alert>}
            {userForm.success.done && <Alert severity='success'>{userForm.success.message}</Alert>}

            <br/>
            {detail.loading && props.action === 'UPDATE'
                ? <div><LinearProgress/><p style={{textAlign: 'center'}}><i>Загружаем . . . </i></p></div>
                :
                <form onSubmit={handleSubmit}>

                    <TextField
                        id='username'
                        name='username'
                        disabled={props.action === 'DELETE'}
                        value={username}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='username'
                        variant='outlined'
                    />


                    <TextField
                        id='group_id'
                        name='group_id'
                        disabled={true}
                        type={'number'}
                        value={group_id}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setGroupId(Number(e.target.value))}
                        fullWidth={true}
                        size='small'
                        label='group id'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />

                    <TextField
                        id='email'
                        name='email'
                        disabled={props.action === 'DELETE'}
                        value={email}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='email'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />

                    <TextField
                        id='phone'
                        name='phone'
                        disabled={props.action === 'DELETE'}
                        value={phone}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='phone'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />

                    <TextField
                        id='description'
                        name='description'
                        disabled={props.action === 'DELETE'}
                        value={description}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='description'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />

                    <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                        <Button type='submit'
                                variant='outlined'
                                color={props.action === 'DELETE' ? 'error' : 'primary'}
                                loadingPosition='start'>
                            {props.action === 'ADD' ? 'Добавить'
                                : props.action === 'UPDATE' ? 'Изменить'
                                    : props.action === 'DELETE' ? 'Удалить' : ''
                            }
                        </Button>
                    </Box>
                </form>
            }
        </Card>
    )
}


export default FormUser