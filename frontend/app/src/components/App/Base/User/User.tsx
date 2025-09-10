import React, {useState} from 'react'
import {PageContainer} from '@toolpad/core/PageContainer'
import {Alert, Box, Button} from '@mui/material'

import ListUsers from './ListUsers/ListUsers'
import DialogComponent from '../../Dialog/Dialog'
import FormUser from './FormUser/FormUser'


const User = () => {

    const [open, setOpen] = useState<boolean>(false)
    const [message, setMessage] = useState<string>('')

    return (
        <PageContainer>
            <Box sx={{textAlign: 'left', marginBottom: '1rem'}}>
                <Button onClick={() => setOpen(true)} variant='outlined'> Новый пользователь </Button>
            </Box>

            {message && <Alert severity='success'>{message}</Alert>}
            <br/>
            <ListUsers handleSuccessMessage={(msg: string) => setMessage(msg)}/>

            <DialogComponent
                open={open}
                handleClose={() => setOpen(false)}
                form={
                    <FormUser
                        action='CREATE'
                        handleClose={() => setOpen(false)}
                        handleSuccessMessage={(msg: string) => setMessage(msg)}
                    />
                }
            />
        </PageContainer>
    )
}

export default User