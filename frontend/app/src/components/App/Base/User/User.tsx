import {useState} from 'react'
import {PageContainer} from '@toolpad/core/PageContainer'
import {Box, Button} from '@mui/material'

import ListUsers from './ListUsers/ListUsers'
import DialogComponent from '../../Dialog/Dialog'
import FormUser from './FormUser/FormUser'


const User = () => {

    const [open, setOpen] = useState<boolean>(false)

    return (
        <PageContainer>
            <Box sx={{textAlign: 'left', marginBottom: '1rem'}}>
                <Button onClick={() => setOpen(true)} variant='outlined'> Новый пользователь </Button>
            </Box>

            <ListUsers/>

            <DialogComponent
                open={open}
                handleClose={() => setOpen(false)}
                form={
                    <FormUser action='CREATE'/>
                }
            />
        </PageContainer>
    )
}

export default User