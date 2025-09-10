import * as React from 'react'
import {ReactElement, useEffect, useState} from 'react'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import TableBody from '@mui/material/TableBody'
import TableContainer from '@mui/material/TableContainer'
import DeleteIcon from '@mui/icons-material/Delete'
import CreateIcon from '@mui/icons-material/Create'
import {IconButton, Pagination, Stack, Typography} from '@mui/material'

import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks'
import {userListSelector} from '../../../../../redux/selectors/userSelector'
import {BaseDetailUser, listUser, ListUserType} from '../../../../../redux/slices/userSlice'
import FormUser from '../FormUser/FormUser'
import DialogComponent from '../../../Dialog/Dialog'


type createDataType = {
    id: number
    username: string
    email: string
    phone: string
    is_active: boolean
    is_installer: boolean
}

type PropsType = {
    handleSuccessMessage: (msg: string) => void,
}


const ListUsers = ({handleSuccessMessage}: PropsType) => {
    const createData = (
        id: number,
        username: string,
        email: string,
        phone: string,
        is_active: boolean,
        is_installer: boolean,
    ) => {
        return {id, username, email, phone, is_active, is_installer};
    }

    const [page, setPage] = useState<number>(1)
    const [openDialog, setOpenDialog] = useState<boolean>(false)
    const [form, setForm] = useState<ReactElement | null>(null)
    const users: ListUserType = useAppSelector(userListSelector)
    const dispatch = useAppDispatch()

    const rows: createDataType[] = users.items.map((user: BaseDetailUser) =>
        createData(user.id, user.username, user.email, user.phone, user.is_active, user.is_installer)
    )

    const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
        setPage(value)
        dispatch(listUser(value))
    }

    const handleChangeUser = (userId: number) => {
        setOpenDialog(true)
        setForm(
            <FormUser
            id={userId}
            action='UPDATE'
            handleClose={() => setOpenDialog(false)}
            handleSuccessMessage={handleSuccessMessage}
            />
        )
    }

    const handleDeleteUser = (userId: number) => {
        setOpenDialog(true)
        setForm(
            <FormUser
                id={userId}
                action='DELETE'
                handleClose={() => setOpenDialog(false)}
                handleSuccessMessage={handleSuccessMessage}
            />
        )
    }

    useEffect(() => {
        dispatch(listUser(page))
    }, [])

    return (
        <TableContainer component={Paper}>
            <Table sx={{minWidth: 650}} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>id</TableCell>
                        <TableCell align="center">Название</TableCell>
                        <TableCell align="center">Email</TableCell>
                        <TableCell align="center">Телефон</TableCell>
                        <TableCell align="center">Статус активации</TableCell>
                        <TableCell align="center">Администратор</TableCell>
                        <TableCell align="center">Изменить</TableCell>
                        <TableCell align="center">Удалить</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <TableRow key={row.id}>
                            <TableCell component="th" scope="row">{row.id}</TableCell>
                            <TableCell align='center'>{row.username}</TableCell>
                            <TableCell align='center'>{row.email}</TableCell>
                            <TableCell align='center'>{row.phone}</TableCell>
                            <TableCell align='center'>{row.is_active}</TableCell>
                            <TableCell align='center'>{row.is_installer}</TableCell>
                            <TableCell align='center'>
                                <IconButton aria-label='change'>
                                    <CreateIcon onClick={() => handleChangeUser(row.id)} color='success'/>
                                </IconButton>
                            </TableCell>
                            <TableCell align='center'>
                                <IconButton aria-label='delete'>
                                    <DeleteIcon onClick={() => handleDeleteUser(row.id)} color='error'/>
                                </IconButton>
                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Stack sx={{margin: '0.5rem 1rem'}} spacing={2} alignItems='end'>
                <Typography>Всего пользователей: {users.total}</Typography>
                <Pagination size='large'
                            count={users.pages}
                            page={users.page}
                            onChange={handleChangePage}
                            variant='outlined'
                            color='primary'/>
            </Stack>
            <DialogComponent
                open={openDialog}
                handleClose={() => setOpenDialog(false)}
                form={form}
            />
        </TableContainer>
    )
}

export default ListUsers