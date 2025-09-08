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


type PropsType = {
    group: DetailGroup
    handleRegeneratedGroup: () => void
    handleCreatedGroup: (msg: string) => void
}


const ActionMenu = ({group, handleCreatedGroup, handleRegeneratedGroup}: PropsType) => {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [openDialog, setOpenDialog] = useState(false)
    const [form, setForm] = useState<ReactElement | null>(null)

    const open: boolean = Boolean(anchorEl)

    const formGroup = useSelector(formGroupSelector)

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
        // setForm(
        //     <FormUser
        //         username=''
        //         group_id={group.id}
        //         email=''
        //         phone=''
        //         description=''
        //         action={'ADD'}
        //     />
        // )
    }

    const handleCloseDialog: () => void = () => {
        setOpenDialog(false)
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