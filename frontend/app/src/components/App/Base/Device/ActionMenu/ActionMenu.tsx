import React, {MouseEvent, ReactElement, useState} from 'react'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'

import DialogComponent from '../../../Dialog/Dialog'
import {useAppDispatch} from '../../../../../redux/hooks'
import FormDevice from '../FormDevice/FormDevice'
import {afterCUDDeviceReducer} from '../../../../../redux/slices/deviceSlice'


type PropsType = {
    device: {
        id: number,
    }
}


const ActionMenu = ({device}: PropsType) => {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [openDialog, setOpenDialog] = useState(false)
    const [form, setForm] = useState<ReactElement | null>(null)

    const dispatch = useAppDispatch()


    const open = Boolean(anchorEl)
    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(null)
    }

    const handleClickOpenEditUser = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormDevice
            id={device.id}
            handleClose={() => setOpenDialog(false)}
            handleSuccessMessage={(msg: string)=>{}}
            action='UPDATE'
        />)

    }

    const handleClickOpenDeleteUser = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormDevice
            id={device.id}
            handleClose={() => setOpenDialog(false)}
            handleSuccessMessage={(msg: string)=>{}}
            action='DELETE'
        />)
    }


    const handleCloseDialog = () => {
        setOpenDialog(false)
        dispatch(afterCUDDeviceReducer())
    }


    return (
        <div>
            <div onClick={handleClick}>
                <MoreHorizIcon/>
            </div>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{vertical: 'top', horizontal: 'left'}}
                transformOrigin={{vertical: 'top', horizontal: 'left'}}
            >
                <MenuItem onClick={handleClickOpenEditUser}>Редактировать</MenuItem>
                <MenuItem onClick={handleClickOpenDeleteUser}>Удалить</MenuItem>
            </Menu>

            <DialogComponent
                open={openDialog}
                handleClose={handleCloseDialog}
                form={form}
            />

        </div>
    )
}


export default ActionMenu