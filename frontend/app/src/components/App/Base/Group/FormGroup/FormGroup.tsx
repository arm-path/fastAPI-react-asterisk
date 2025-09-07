import {ChangeEvent, useState} from 'react'
import {useSelector} from 'react-redux'
import {Alert, Box, Button, Card, TextField, Typography} from '@mui/material'

import {createGroup, deleteGroup, updateGroup} from '../../../../../redux/slices/groupSlice'
import {useAppDispatch} from '../../../../../redux/hooks'
import {formGroupSelector} from '../../../../../redux/selectors/GroupSelector'


type PropsType = {
    title: string
    logical_address: number
    group_id: number
    action: 'ADD' | 'UPDATE' | 'DELETE'
}


const FormGroup = (props: PropsType) => {
    const [title, setTitle] = useState<string>(props.title || '')
    const [logical_address, setAddress] = useState<number>(props.logical_address || 0)


    const dispatch = useAppDispatch()

    const group = useSelector(formGroupSelector)

    const handleSubmit = (e: any) => {
        e.preventDefault()
        if (props.action === 'ADD') {
            dispatch(createGroup({title, logical_address, group_id: props.group_id}))
        }
        if (props.action === 'UPDATE') {
            dispatch(updateGroup({title, logical_address, id: props.group_id}))
        }
        if (props.action === 'DELETE') {
            dispatch(deleteGroup(props.group_id))
        }
    }
    return (
        <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
            <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                {props.action === 'ADD' ? 'Добавление группы'
                    : props.action === 'UPDATE' ? `Изменение группы "${props.title}"`
                        : props.action === 'DELETE' ? `Удаление группы "${props.title}"` : ''
                }
            </Typography>

            <div> {group.status === 'error' && <Alert severity='error'>{group.message}</Alert>} </div>
            <div> {group.status === 'warning' && <Alert severity='warning'>{group.message}</Alert>} </div>
            <br/>

            <form onSubmit={handleSubmit}>

                <TextField
                    id='title'
                    name='title'
                    disabled={props.action === 'DELETE'}
                    value={title}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                    fullWidth={true}
                    size='small'
                    label='Title'
                    variant='outlined'
                />


                <TextField
                    id='address'
                    name='logical_address'
                    disabled={props.action === 'DELETE'}
                    type={'number'}
                    value={logical_address}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setAddress(Number(e.target.value))}
                    fullWidth={true}
                    size='small'
                    label='logical address'
                    variant='outlined'
                    sx={{marginTop: 2}}
                />

                <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                    <Button type='submit'
                            variant='outlined'
                            color={props.action === 'DELETE' ? 'error' : 'primary'}
                            loadingPosition='start'>
                        {props.action === 'ADD' ? 'Добавить'
                            : props.action === 'UPDATE' ? 'Изменить'
                                : props.action === 'DELETE' ? 'Удалить' : ''
                        }
                    </Button>
                </Box>
            </form>
        </Card>
    )
}


export default FormGroup