import {MouseEvent, ReactElement, useState} from 'react'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'

import DialogComponent from '../../../Dialog/Dialog'
import FormGroup from '../FormGroup/FormGroup'
import {DetailGroup} from '../../../../../redux/slices/groupSlice'
import FormUser from '../../User/FormUser/FormUser'
import {useSelector} from 'react-redux';
import {formGroupSelector} from '../../../../../redux/selectors/GroupSelector';
import FormDevice from '../../Device/FormDevice/FormDevice';
import {userCUDSelector} from '../../../../../redux/selectors/userSelector';
import {deviceCUDSelector} from '../../../../../redux/selectors/deviceSelector';


type PropsType = {
    group: DetailGroup
    handleRegeneratedGroup: () => void
    handleCreatedGroup: (msg: string) => void
    handleCreatedEntities: (msg: string) => void
}


const ActionMenu = (
    {group, handleCreatedGroup, handleRegeneratedGroup, handleCreatedEntities}: PropsType) => {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [openDialog, setOpenDialog] = useState(false)
    const [form, setForm] = useState<ReactElement | null>(null)

    const open: boolean = Boolean(anchorEl)

    const formGroup = useSelector(formGroupSelector)
    const formUser = useSelector(userCUDSelector)
    const formDevice = useSelector(deviceCUDSelector)

    const handleClick: (event: MouseEvent<HTMLElement>) => void = (event) => {
        setAnchorEl(event.currentTarget)
    }

    const handleClose: () => void = () => {
        setAnchorEl(null)
    }

    const handleClickOpenEditGroup: () => void = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormGroup
            title={group.title}
            logical_address={group.logical_address}
            group_id={group.id}
            action='UPDATE'
        />)
    }

    const handleClickOpenCreateGroup: () => void = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormGroup
            title=''
            logical_address={0}
            group_id={group.id}
            action='ADD'
        />)
    }

    const handleClickOpenDeleteGroup: () => void = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(<FormGroup
            title={group.title}
            logical_address={group.logical_address}
            group_id={group.id}
            action='DELETE'/>)
    }

    const handleClickOpenCreateUser: () => void = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(
            <FormUser
                createByGroup={[{id: group.id, title: group.title}]}
                handleClose={() => setOpenDialog(false)}
                handleSuccessMessage={() => {
                }}
                action='CREATE'
            />
        )
    }

    const handleClickOpenCreateDevice: () => void = () => {
        setAnchorEl(null)
        setOpenDialog(true)
        setForm(
            <FormDevice
                createByGroup={[{id: group.id, title: group.title}]}
                handleClose={() => setOpenDialog(false)}
                handleSuccessMessage={() => {

                }}
                action='CREATE'
            />
        )
    }

    const handleCloseDialog: () => void = () => {
        setOpenDialog(false)
    }


    if (formUser.status === 'success') {
        handleCreatedEntities('User was successfully created')
    }

    if (formDevice.status === 'success') {
        handleCreatedEntities('Device was successfully created')
    }

    if (openDialog && formGroup.status === 'success') {
        handleCloseDialog()
        handleCreatedGroup(formGroup.message)
        handleRegeneratedGroup()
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
                <MenuItem onClick={handleClickOpenCreateDevice}>Новое устройство</MenuItem>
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