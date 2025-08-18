import {MouseEvent, ReactElement, useState} from 'react'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'

import DialogComponent from '../../../Dialog/Dialog'
import FormGroup from '../FormGroup/FormGroup'
import {createdUpdatedReducer, getListGroup, StructureGroup} from '../../../../../redux/slices/groupSlice'
import {useSelector} from 'react-redux'
import {groupFormSelector} from '../../../../../redux/selectors'
import {useAppDispatch} from '../../../../../redux/hooks'
import FormUser from '../../User/FormUser/FormUser'


type PropsType = {
    group: StructureGroup
}


const ActionMenu = ({group}: PropsType) => {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [openDialog, setOpenDialog] = useState(false)
    const [form, setForm] = useState<ReactElement | null>(null)

    const formGroup = useSelector(groupFormSelector)
    const dispatch = useAppDispatch()


    const open = Boolean(anchorEl)
    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(null)
    }

    const handleClickOpenEditGroup = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormGroup
            title={group.title}
            logical_address={group.logical_address}
            group_id={group.id}
            action='UPDATE'
        />)
    }

    const handleClickOpenCreateGroup = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormGroup
            title=''
            logical_address={0}
            group_id={group.id}
            action='ADD'
        />)
    }

    const handleClickOpenDeleteGroup = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormGroup
            title={group.title}
            logical_address={group.logical_address}
            group_id={group.id}
            action='DELETE'/>)
    }

    const handleClickOpenCreateUser = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(
            <FormUser
                username=''
                group_id={group.id}
                email=''
                phone=''
                description=''
                action={'ADD'}
            />
        )
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
    }

    if (formGroup.success.done) {
        if (openDialog) {
            setOpenDialog(false)

            dispatch(createdUpdatedReducer())
            dispatch(getListGroup())
        }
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
                <MenuItem onClick={handleClickOpenEditGroup}>Редактировать</MenuItem>
                <MenuItem onClick={handleClickOpenCreateGroup}>Новая группа</MenuItem>
                <MenuItem onClick={handleClickOpenCreateUser}>Новый пользователь</MenuItem>
                <MenuItem onClick={handleClickOpenDeleteGroup}>Удалить</MenuItem>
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