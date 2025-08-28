import React, {MouseEvent, useEffect, useState} from 'react'
import {useSelector} from 'react-redux'
import {PageContainer} from '@toolpad/core/PageContainer'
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

import {detailGroup, DetailGroup, listGroup} from '../../../../redux/slices/groupSlice'
import {useAppDispatch} from '../../../../redux/hooks'
import ActionMenu from './ActionMenu/ActionMenu'
import GroupUser from '../User/GroupUser/GroupUser'
import GroupDevice from '../Device/GroupDevice/GroupDevice'
import {UserInGroups} from '../../../../redux/slices/userSlice'
import {DeviceInGroups} from '../../../../redux/slices/deviceSlice'
import {entitiesGroupSelector, listGroupSelector, loadingGroupSelector} from '../../../../redux/selectors/GroupSelector'


type PropsType = {
    group: DetailGroup
}


const GroupItem = ({group}: PropsType) => {
    const [open, setOpen] = useState(false)

    const dispatch = useAppDispatch()
    const entities = useSelector(entitiesGroupSelector)

    const groups: DetailGroup[] = entities[group.id]?.groups || []
    const users: UserInGroups[] = entities[group.id]?.users || []
    const devices: DeviceInGroups[] = entities[group.id]?.devices || []

    const handleClick = () => {
        setOpen(!open)
        if (!groups || groups.length === 0) dispatch(detailGroup(group.id))
    }

    return (
        <>
            <ListItemButton onClick={handleClick}
                            sx={{pl: 2, maxWidth: 350, display: 'flex', alignItems: 'center'}}>
                {open ? <ArrowDropDownIcon/> : <ArrowRightIcon/>}
                <ListItemIcon> <DomainIcon/> </ListItemIcon>
                <ListItemText primary={group.title} sx={{margin: 0}}/>
                <ListItemIcon onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                              onMouseDown={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                    <ActionMenu group={group}/>
                </ListItemIcon>
            </ListItemButton>

            <Collapse in={open} timeout='auto' unmountOnExit>
                <List component='div' disablePadding sx={{pl: 4}}>
                    {groups.map((subgroup: any) => (
                        <GroupItem key={subgroup.id} group={subgroup}/>
                    ))}
                </List>
            </Collapse>

            {users.map((el: UserInGroups) => <GroupUser user={el} isOpen={open}/>)}
            {devices.map((el: DeviceInGroups) => <GroupDevice device={el} isOpen={open}/>)}
        </>
    );
};

const Group = () => {

    const groups = useSelector(listGroupSelector)
    const loading = useSelector(loadingGroupSelector)
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(listGroup())
    }, [])


    return (
        <PageContainer>
            <Backdrop sx={{color: '#fff'}} open={loading}>
                <CircularProgress color='inherit'/>
            </Backdrop>

            <List component='nav'>
                {groups.map((group: DetailGroup) => (
                    <GroupItem key={group.id} group={group}/>
                ))}
            </List>
        </PageContainer>
    );
};

export default Group;