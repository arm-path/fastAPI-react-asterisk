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
import CreateIcon from '@mui/icons-material/Create'

import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks'
import FormSip from '../FormSip/FormSip'
import DialogComponent from '../../../Dialog/Dialog'
import {AuthSip, ListAuthSip, listSip} from '../../../../../redux/slices/sipSlice'
import {sipListSelector} from '../../../../../redux/selectors/sipSelector'


type PropsType = {
    handleSuccessMessage: (msg: string) => void,
}


const ListSip = ({handleSuccessMessage}: PropsType) => {

    const [page, setPage] = useState<number>(1)
    const [openDialog, setOpenDialog] = useState<boolean>(false)
    const [form, setForm] = useState<ReactElement | null>(null)
    const sip: ListAuthSip = useAppSelector(sipListSelector)
    const dispatch = useAppDispatch()

    const rows: Array<AuthSip> = sip.items.map((s: AuthSip) => ({...s}))


    const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
        setPage(value)
        dispatch(listSip(page))
    }

    const handleChangeSip: (userId: number) => void = (userId: number) => {
        setOpenDialog(true)
        setForm(
            <FormSip
                id={userId}
                action='UPDATE'
                handleClose={() => setOpenDialog(false)}
                handleSuccessMessage={handleSuccessMessage}
            />
        )
    }

    useEffect(() => {
        dispatch(listSip(page))
    }, [])

    return (
        <TableContainer component={Paper}>
            <Table sx={{minWidth: 650}} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>id</TableCell>
                        <TableCell align='center'>SIP</TableCell>
                        <TableCell align='center'>Пароль</TableCell>
                        <TableCell align='center'>Объект</TableCell>
                        <TableCell align='center'>Редактировать</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row: AuthSip) => (
                        <TableRow key={row.id}>
                            <TableCell component='th' scope='row'>{row.id}</TableCell>
                            <TableCell component='th' scope='row'>{row.username}</TableCell>
                            <TableCell align='center'>{row.password}</TableCell>
                            <TableCell align='center'>
                                {row.endpoints[0].device !== null ? row.endpoints[0].device?.title
                                    : row.endpoints[0].user !== null
                                        ? `${row.endpoints[0].user?.phone ? row.endpoints[0].user.phone : row.endpoints[0].user.email}`
                                        : ''
                                }

                            </TableCell>
                            <TableCell align='center'>
                                <IconButton aria-label='change'>
                                    <CreateIcon onClick={() => handleChangeSip(row.id)} color='success'/>
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Stack sx={{margin: '0.5rem 1rem'}} spacing={2} alignItems='end'>
                <Typography>Всего устройств: {sip.total}</Typography>
                <Pagination size='large'
                            count={sip.pages}
                            page={sip.page}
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

export default ListSip