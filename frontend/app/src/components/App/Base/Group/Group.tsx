import React, {ChangeEvent, MouseEvent, useEffect, useState} from 'react'
import {useSelector} from 'react-redux'
import {PageContainer} from '@toolpad/core/PageContainer'
import {Alert, Checkbox} from '@mui/material'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Collapse from '@mui/material/Collapse'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import DomainIcon from '@mui/icons-material/Domain'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import ArrowRightIcon from '@mui/icons-material/ArrowRight'
import {pink} from '@mui/material/colors';

import {
    CUDReducer,
    detailGroup,
    DetailGroup,
    listGroup,
    updatingGroupEntities
} from '../../../../redux/slices/groupSlice'
import {useAppDispatch} from '../../../../redux/hooks'
import ActionMenu from './ActionMenu/ActionMenu'
import GroupUser from '../User/GroupUser/GroupUser'
import GroupDevice from '../Device/GroupDevice/GroupDevice'
import {UserInGroups} from '../../../../redux/slices/userSlice'
import {createDevice, DeviceInGroups, listModelDevice} from '../../../../redux/slices/deviceSlice'
import {
    entitiesGroupSelector,
    groupActionSelector,
    listGroupSelector,
    loadingGroupSelector
} from '../../../../redux/selectors/GroupSelector'
import {ChoicesGroup} from '../User/FormUser/FormUser'


type PropsType = {
    basePage: boolean
    group: DetailGroup,
    handleCreatedGroup: (msg: string) => void
    groupIds?: ChoicesGroup[]
    handleChoiceGroup?: (event: ChangeEvent<HTMLInputElement>, groupID: number, groupTitle: string) => void
}


const GroupItem = (
    {basePage, group, handleCreatedGroup, groupIds, handleChoiceGroup}: PropsType) => {
    const [open, setOpen] = useState(false)

    const dispatch = useAppDispatch()
    const entities = useSelector(entitiesGroupSelector)
    const action: 'create' | 'update' | 'delete' | null = useSelector(groupActionSelector)

    const groups: DetailGroup[] = entities[group.id]?.groups || []
    const users: UserInGroups[] = entities[group.id]?.users || []
    const devices: DeviceInGroups[] = entities[group.id]?.devices || []

    const handleClick = () => {
        setOpen(!open)
        if (!groups || groups.length === 0) dispatch(detailGroup(group.id))
    }


    const handleRegeneratedGroup = () => {
        if (action === 'create') {
            dispatch(detailGroup(group.id))
        }
        if (action === 'update' || action === 'delete') {
            dispatch(detailGroup(group.group_id))
        }
    }

    const handleCreatedEntities = async (msg: string) => {
        await dispatch(updatingGroupEntities(group.id))
        handleCreatedGroup(msg)
    }


    return (
        <>
            <ListItemButton onClick={handleClick}
                            sx={{pl: 2, maxWidth: 350, display: 'flex', alignItems: 'center'}}>
                {open ? <ArrowDropDownIcon/> : <ArrowRightIcon/>}
                {!basePage && groupIds !== undefined && handleChoiceGroup !== undefined &&
                    <div
                        onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                        onMouseDown={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                        <Checkbox sx={{
                            color: pink[800],
                            '&.Mui-checked': {
                                color: pink[600],
                            },

                        }}
                                  checked={groupIds.some((g: any) => g.id === group.id)}
                                  onChange={
                                      (event: ChangeEvent<HTMLInputElement>) => handleChoiceGroup(event, group.id, group.title)
                                  }
                        />
                    </div>
                }
                <ListItemIcon> <DomainIcon/> </ListItemIcon>
                <ListItemText primary={group.title} sx={{margin: 0}}/>
                <ListItemIcon onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                              onMouseDown={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                    {basePage &&
                        <ActionMenu
                            group={group}
                            handleCreatedGroup={handleCreatedGroup}
                            handleRegeneratedGroup={handleRegeneratedGroup}
                            handleCreatedEntities={handleCreatedEntities}
                        />
                    }
                </ListItemIcon>
            </ListItemButton>

            <Collapse in={open} timeout='auto' unmountOnExit>
                <List component='div' disablePadding sx={{pl: 4}}>
                    {groups.map((subgroup: any) => (
                        <GroupItem
                            key={subgroup.id}
                            basePage={basePage}
                            group={subgroup}
                            handleCreatedGroup={handleCreatedGroup}
                            groupIds={groupIds}
                            handleChoiceGroup={handleChoiceGroup}
                        />
                    ))}
                </List>
            </Collapse>
            {basePage && users.map((el: UserInGroups) => (
                <GroupUser
                    user={el}
                    group_id={group.id}
                    isOpen={open}
                    handleCreatedGroup={handleCreatedGroup}
                />))}
            {basePage && devices.map((el: DeviceInGroups) => (<
                GroupDevice
                device={el}
                group_id={group.id}
                handleCreatedGroup={handleCreatedGroup}
                isOpen={open}
            />))}
        </>
    );
}


type propsGroupType = {
    basePage: boolean,
    groupIds?: ChoicesGroup[]
    handleChoiceGroup?: (event: ChangeEvent<HTMLInputElement>, groupID: number, groupTitle: string) => void
}

const Group = ({basePage, groupIds, handleChoiceGroup}: propsGroupType) => {

    const [message, setMessage] = useState('')

    const groups = useSelector(listGroupSelector)
    const loading = useSelector(loadingGroupSelector)
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(listGroup())
        dispatch(listModelDevice())
    }, [])

    const handleCreatedGroup: (msg: string) => void = (msg: string) => {
        setMessage(msg)
        dispatch(CUDReducer())
    }


    return (
        <PageContainer>
            <Backdrop sx={{color: '#fff'}} open={loading}>
                <CircularProgress color='inherit'/>
            </Backdrop>
            {message && <Alert severity='success' sx={{marginBottom: '1rem'}}>{message}</Alert>}
            <List component='nav'>
                {groups.map((group: DetailGroup) => (
                    <GroupItem key={group.id}
                               basePage={basePage}
                               group={group}
                               handleCreatedGroup={handleCreatedGroup}
                               groupIds={groupIds}
                               handleChoiceGroup={handleChoiceGroup}
                    />
                ))}
            </List>
        </PageContainer>
    );
};

export default Group;