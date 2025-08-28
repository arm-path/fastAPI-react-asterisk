import React, {useEffect, useState} from 'react'
import {PageContainer} from '@toolpad/core/PageContainer'
import List from '@mui/material/List'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import {Box, Button} from '@mui/material'

import {DetailGroup, listGroup} from '../../../../redux/slices/groupSlice'
import {useAppDispatch} from '../../../../redux/hooks'


const Group = () => {

    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(listGroup())
    }, [])

    const [openDialog, setOpenDialog] = useState(false)


    // if (formGroup.success.done) {
    //     if (openDialog) {
    //         setOpenDialog(false)
    //
    //         dispatch(createdUpdatedReducer())
    //         dispatch(getListGroup())
    //     }
    // }

    return (
        <PageContainer>
            <Backdrop sx={{color: '#fff'}} open={false}>
                <CircularProgress color='inherit'/>
            </Backdrop>
            {/*{formGroup.success.message &&*/}
            {/*    <Alert severity="success" sx={{marginBottom: '1rem'}}>*/}
            {/*        {formGroup.success.message}*/}
            {/*    </Alert>*/}
            {/*}*/}
            <Box sx={{textAlign: 'left'}}>
                <Button onClick={() => setOpenDialog(true)} variant="outlined"> Новая группа </Button>
            </Box>

            <List sx={{width: '100%', maxWidth: 360}} component='nav'>

            </List>
            {/*<DialogComponent*/}
            {/*    open={openDialog}*/}
            {/*    handleClose={() => setOpenDialog(false)}*/}
            {/*    form={*/}
            {/*        <FormGroup*/}
            {/*            title=''*/}
            {/*            logical_address={0}*/}
            {/*            group_id={0}*/}
            {/*            action='ADD'/>*/}
            {/*    }*/}
            {/*/>*/}
        </PageContainer>
    );
};

export default Group;