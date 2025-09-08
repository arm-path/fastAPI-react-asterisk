import * as React from 'react'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import TableBody from '@mui/material/TableBody'
import TableContainer from '@mui/material/TableContainer'


const ListUsers = () => {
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

    const rows = [
        createData(1, 'Rinat Ahtyamov', '', '', true, true),
    ]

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
                            <TableCell align="center">{row.username}</TableCell>
                            <TableCell align="center">{row.email}</TableCell>
                            <TableCell align="center">{row.phone}</TableCell>
                            <TableCell align="center">{row.is_active}</TableCell>
                            <TableCell align="center">{row.is_installer}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default ListUsers