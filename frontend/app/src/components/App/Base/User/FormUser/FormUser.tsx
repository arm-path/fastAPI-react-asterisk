import React, {ChangeEvent, useState} from 'react'
import {
    Alert,
    Box,
    Button,
    Card,
    IconButton,
    InputBase,
    LinearProgress,
    ListItem,
    TextField,
    Typography
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import Paper from '@mui/material/Paper'
import Drawer from '@mui/material/Drawer'
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'

import {useAppSelector} from '../../../../../redux/hooks'
import {userCUDSelector} from '../../../../../redux/selectors/userSelector'
import GroupChoices from './GroupChoices/GroupChoices'
import {getAction, getTitle} from '../../../../../redux/utils'


type PropsType = {
    id?: number
    action: 'CREATE' | 'UPDATE' | 'DELETE'


}

export type ChoicesGroup = {
    id: number;
    title: string;
};

const FormUser = ({id, action}: PropsType) => {

    const [username, setUsername] = useState<string>('')
    const [email, setEmail] = useState<string>('')
    const [phone, setPhone] = useState<string>('')
    const [openChoiceGroup, setOpenChoiceGroup] = React.useState(false)
    const [loading, setLoading] = useState<boolean>(false)

    const [groupIds, setGroupIds] = useState<ChoicesGroup[]>([])
    const [groups, setGroups] = useState<ChoicesGroup[]>([])

    const toggleDrawer = (newOpen: boolean) => () => {
        setOpenChoiceGroup(newOpen)
    }

    const form = useAppSelector(userCUDSelector)


    const handleSubmit = (e: any) => {
        e.preventDefault()
    }

    const handleChoiceGroup = (
        event: ChangeEvent<HTMLInputElement>, groupId: number, groupTitle: string) => {
        const checked = event.target.checked;
        if (checked) {
            setGroupIds(prev => {
                if (prev.some(group => group.id === groupId)) return prev
                return [...prev, {id: groupId, title: groupTitle}]
            });
        } else {
            setGroupIds(prev => prev.filter(group => group.id !== groupId))
        }
    }

    const handleCancelChoiceGroup = () => {
        setGroupIds([])
        setOpenChoiceGroup(false)
    }

    const handleConfirmChoiceGroup = () => {
        setGroups([...groupIds])
        setOpenChoiceGroup(false)
    }

    const openDialogChoicesGroup = () => {
        setGroupIds([...groups])
        setOpenChoiceGroup(true)
    }


    return (
        <Card sx={{width: 500, padding: 3, paddingTop: 6, paddingBottom: 6}} variant='outlined'>
            <Typography sx={{marginBottom: 3}} align={'center'} variant="h5" component="div">
                {getTitle(action, 'пользователя')}
            </Typography>

            {form.status === 'error' && <Alert severity='error'>{form.message}</Alert>}
            {form.status === 'success' && <Alert severity='success'>{form.message}</Alert>}

            <br/>
            {loading && action === 'UPDATE'
                ? <div><LinearProgress/><p style={{textAlign: 'center'}}><i>Загружаем . . . </i></p></div>
                :
                <form onSubmit={handleSubmit}>

                    <TextField
                        id='username'
                        name='username'
                        disabled={action === 'DELETE'}
                        value={username}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='Имя пользователя'
                        variant='outlined'
                    />

                    <Paper
                        component="form"
                        sx={{marginTop: '1rem', display: 'flex', alignItems: 'center'}}
                    >
                        <InputBase
                            fullWidth={true}
                            sx={{ml: 1, flex: 1}}
                            placeholder='Выбрать группу'
                            inputProps={{'aria-label': ''}}
                        />
                        <IconButton type='button' sx={{p: '10px'}} aria-label="search">
                            <SearchIcon onClick={openDialogChoicesGroup}/>
                        </IconButton>
                    </Paper>
                    {groups.length > 0 && <br/>}
                    {
                        groups.map(group => {
                            return (
                                <ListItem disablePadding>
                                    <ListItemButton>
                                        <ListItemIcon>
                                            <DoDisturbOnIcon color='error'/>
                                        </ListItemIcon>
                                        <ListItemText primary={group.title}/>
                                    </ListItemButton>
                                </ListItem>
                            )
                        })
                    }

                    <TextField
                        id='email'
                        name='email'
                        disabled={action === 'DELETE'}
                        value={email}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='email'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />

                    <TextField
                        id='phone'
                        name='phone'
                        disabled={action === 'DELETE'}
                        value={phone}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='Телефон'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />


                    <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                        <Button type='submit'
                                variant='outlined'
                                color={action === 'DELETE' ? 'error' : 'primary'}
                                loadingPosition='start'>
                            {getAction(action)}
                        </Button>
                    </Box>
                </form>
            }
            <Drawer anchor='bottom'
                    open={openChoiceGroup}
                    onClose={toggleDrawer(false)}
                    sx={{zIndex: 20000, minHeight: 300}}>
                {<GroupChoices
                    groupIds={groupIds}
                    handleChoiceGroup={handleChoiceGroup}
                    handleCancelChoiceGroup={handleCancelChoiceGroup}
                    handleConfirmChoiceGroup={handleConfirmChoiceGroup}
                />}
            </Drawer>
        </Card>
    )
}


export default FormUser