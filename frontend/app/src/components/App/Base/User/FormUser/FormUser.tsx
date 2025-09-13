import React, {ChangeEvent, useEffect, useState} from 'react'
import validator from 'validator'
import {
    Alert,
    Box,
    Button,
    Card,
    Checkbox,
    FormControlLabel,
    FormGroup,
    LinearProgress,
    TextField,
    Typography
} from '@mui/material'

import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks'
import {userCUDSelector, userDetailSelector} from '../../../../../redux/selectors/userSelector'
import {getAction, getTitle} from '../../../../../redux/utils'
import {
    afterCUDUserReducer,
    createUser,
    deleteUser,
    detailUser,
    updateUser
} from '../../../../../redux/slices/userSlice'
import FormChooseGroup from '../../Group/FormChooseGroup/FormChooseGroup'


type PropsType = {
    id?: number
    createByGroup?: ChoicesGroup[]
    handleClose: () => void
    handleSuccessMessage: (msg: string) => void
    action: 'CREATE' | 'UPDATE' | 'DELETE'
}

export type ChoicesGroup = {
    id: number;
    title: string;
};

const FormUser = ({id, createByGroup, action, handleClose, handleSuccessMessage}: PropsType) => {

    const [username, setUsername] = useState<string>('')
    const [usernameTouched, setUsernameTouched] = useState<boolean>(false)
    const [email, setEmail] = useState<string>('')
    const [phone, setPhone] = useState<string>('')
    const [isInstaller, setIsInstaller] = useState<boolean>(false)
    const [isActive, setIsActive] = useState<boolean>(false)
    const [groups, setGroups] = useState<ChoicesGroup[]>([])
    const [loading, setLoading] = useState<boolean>(false)

    const form = useAppSelector(userCUDSelector)
    const user = useAppSelector(userDetailSelector)
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (id) dispatch(detailUser(id))
    }, [id, dispatch])

    useEffect(() => {
        if (createByGroup) setGroups(createByGroup)
    }, []);

    useEffect(() => {
        if (user.data && id) {
            setUsername(user.data.username || '')
            setUsernameTouched(true)
            setEmail(user.data.email || '')
            setPhone(user.data.phone || '')
            setIsInstaller(user.data.is_installer || false)
            setIsActive(user.data.is_active || false)
            setGroups([...user.data.groups.map((group) => ({id: group.id, title: group.title}))])
        }
    }, [user.data, id])

    const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.currentTarget.value)
        if (!usernameTouched) setUsernameTouched(true)
    }

    const handleSubmit = (e: any) => {
        e.preventDefault()
        if (action === 'CREATE') {
            const groupNumbersId: number[] = groups.map((group) => group.id)
            dispatch(createUser({username, groups: groupNumbersId, email, phone, is_installer: isInstaller}))
        }
        if (action === 'UPDATE' && id) {
            const groupNumbersId: number[] = groups.map((group) => group.id)
            dispatch(updateUser({id, username, groups: groupNumbersId, email, phone, is_installer: isInstaller}))
        }
        if (action === 'DELETE' && id) {
            dispatch(deleteUser(id))
        }

    }
    if (form.status === 'success') {
        handleSuccessMessage(form.message)
        dispatch(afterCUDUserReducer())
        handleClose()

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
                        required
                        error={usernameTouched && username === ''}
                        disabled={action === 'DELETE'}
                        value={username}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => handleUsernameChange(e)}
                        fullWidth={true}
                        size='small'
                        label='Имя пользователя'
                        variant='outlined'
                    />

                    <FormChooseGroup groups={groups} setGroups={setGroups} isOnly={false}/>

                    <TextField
                        id='email'
                        name='email'
                        disabled={action === 'DELETE'}
                        value={email}
                        error={email !== '' && !validator.isEmail(email)}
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
                        error={phone !== '' && !validator.isMobilePhone(phone)}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                        fullWidth={true}
                        size='small'
                        label='Телефон'
                        variant='outlined'
                        sx={{marginTop: 2}}
                    />
                    <FormGroup>
                        <FormControlLabel
                            control={<Checkbox/>}
                            label='Администратор'
                            checked={isInstaller}
                            onChange={() => setIsInstaller(!isInstaller)}
                            disabled={action === 'DELETE'}
                        />
                        <FormControlLabel
                            disabled
                            checked={isActive}
                            control={<Checkbox/>}
                            label='Активная учетная запись'
                        />
                    </FormGroup>


                    <Box sx={{display: 'flex', justifyContent: 'flex-end', marginTop: 3}}>
                        <Button type='submit'
                                variant='outlined'
                                color={action === 'DELETE' ? 'error' : 'primary'}
                                loadingPosition='start'
                                disabled={
                                    !(
                                        (username !== '') &&
                                        (!email || validator.isEmail(email)) &&
                                        (!phone || validator.isMobilePhone(phone)) &&
                                        (groups.length > 0)
                                    )
                                }>
                            {getAction(action)}
                        </Button>
                    </Box>
                </form>
            }
        </Card>
    )
}


export default FormUser