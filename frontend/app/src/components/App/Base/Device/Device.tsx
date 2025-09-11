import React, {useState} from 'react'
import {PageContainer} from '@toolpad/core/PageContainer'
import {Alert, Box, Button} from '@mui/material'

import ListDevices from './ListDevices/ListDevices'
import DialogComponent from '../../Dialog/Dialog'
import FormDevice from './FormDevice/FormDevice'


const Device = () => {

    const [open, setOpen] = useState<boolean>(false)
    const [message, setMessage] = useState<string>('')

    return (
        <PageContainer>
            <Box sx={{textAlign: 'left', marginBottom: '1rem'}}>
                <Button onClick={() => setOpen(true)} variant='outlined'> Новое устройство </Button>
            </Box>

            {message && <Alert severity='success'>{message}</Alert>}
            <br/>
            <ListDevices handleSuccessMessage={(msg: string) => setMessage(msg)}/>

            <DialogComponent
                open={open}
                handleClose={() => setOpen(false)}
                form={
                    <FormDevice
                        action='CREATE'
                        handleClose={() => setOpen(false)}
                        handleSuccessMessage={(msg: string) => setMessage(msg)}
                    />
                }
            />
        </PageContainer>
    )
}


export default Device