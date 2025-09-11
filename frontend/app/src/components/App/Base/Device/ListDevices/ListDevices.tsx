import * as React from 'react'
import {ReactElement, useEffect, useState} from 'react'
import {IconButton, Pagination, Stack, Typography} from '@mui/material'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import TableBody from '@mui/material/TableBody'
import TableContainer from '@mui/material/TableContainer'
import DeleteIcon from '@mui/icons-material/Delete'
import CreateIcon from '@mui/icons-material/Create'

import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks'
import FormDevice from '../FormDevice/FormDevice'
import DialogComponent from '../../../Dialog/Dialog'
import {deviceListSelector} from '../../../../../redux/selectors/deviceSelector'
import {listDevice, ListDevice, ListItemsDevice, listModelDevice} from '../../../../../redux/slices/deviceSlice'


type PropsType = {
    handleSuccessMessage: (msg: string) => void,
}


const ListDevices = ({handleSuccessMessage}: PropsType) => {

    const [page, setPage] = useState<number>(1)
    const [openDialog, setOpenDialog] = useState<boolean>(false)
    const [form, setForm] = useState<ReactElement | null>(null)
    const devices: ListDevice = useAppSelector(deviceListSelector)
    const dispatch = useAppDispatch()

    const rows: Array<ListItemsDevice> = devices.items.map((device: ListItemsDevice) => ({...device}))


    const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
        setPage(value)
        dispatch(listDevice({page: value}))
    }

    const handleChangeDevice: (userId: number) => void = (userId: number) => {
        setOpenDialog(true)
        setForm(
            <FormDevice
                id={userId}
                action='UPDATE'
                handleClose={() => setOpenDialog(false)}
                handleSuccessMessage={handleSuccessMessage}
            />
        )
    }

    const handleDeleteDevice: (userId: number) => void = (userId: number) => {
        setOpenDialog(true)
        setForm(
            <FormDevice
                id={userId}
                action='DELETE'
                handleClose={() => setOpenDialog(false)}
                handleSuccessMessage={handleSuccessMessage}
            />
        )
    }

    useEffect(() => {
        dispatch(listDevice({page}))
        dispatch(listModelDevice())
    }, [])

    return (
        <TableContainer component={Paper}>
            <Table sx={{minWidth: 650}} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>id</TableCell>
                        <TableCell align='center'>Название</TableCell>
                        <TableCell align='center'>Модель</TableCell>
                        <TableCell align='center'>IP адрес</TableCell>
                        <TableCell align='center'>Порт</TableCell>
                        <TableCell align='center'>SIP</TableCell>
                        <TableCell align='center'>Изменить</TableCell>
                        <TableCell align='center'>Удалить</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row: ListItemsDevice) => (
                        <TableRow key={row.id}>
                            <TableCell component='th' scope='row'>{row.id}</TableCell>
                            <TableCell align='center'>{row.title}</TableCell>
                            <TableCell align='center'>{row.model.title}</TableCell>
                            <TableCell align='center'>{row.ip_address}</TableCell>
                            <TableCell align='center'>{row.port}</TableCell>
                            <TableCell align='center'>{row.sip}</TableCell>
                            <TableCell align='center'>
                                <IconButton aria-label='change'>
                                    <CreateIcon onClick={() => handleChangeDevice(row.id)} color='success'/>
                                </IconButton>
                            </TableCell>
                            <TableCell align='center'>
                                <IconButton aria-label='delete'>
                                    <DeleteIcon onClick={() => handleDeleteDevice(row.id)} color='error'/>
                                </IconButton>
                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Stack sx={{margin: '0.5rem 1rem'}} spacing={2} alignItems='end'>
                <Typography>Всего устройств: {devices.total}</Typography>
                <Pagination size='large'
                            count={devices.pages}
                            page={devices.page}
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

export default ListDevices