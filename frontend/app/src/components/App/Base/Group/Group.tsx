import React, {useEffect, useState} from 'react'
import {PageContainer} from '@toolpad/core/PageContainer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Collapse from '@mui/material/Collapse'
import DomainIcon from '@mui/icons-material/Domain'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import ArrowRightIcon from '@mui/icons-material/ArrowRight'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import CoPresentIcon from '@mui/icons-material/CoPresent'
import ScreenLockPortraitIcon from '@mui/icons-material/ScreenLockPortrait'

import {getListGroup} from '../../../../redux/slices/groupSlice'
import {useAppDispatch} from '../../../../redux/hooks'
import {useSelector} from 'react-redux'
import {groupSelector} from '../../../../redux/selectors'
import ActionMenu from './ActionMenu/ActionMenu'


const GroupItem = ({group}: any) => {
    const [open, setOpen] = useState(false)
    const hasSubgroups = group.groups && group.groups.length > 0

    const handleClick = () => {
        if (hasSubgroups || group.users.length > 0 || group.devices.length > 0) {
            setOpen(!open)
        }
    }

    return (
        <>
            <ListItemButton onClick={handleClick} sx={{pl: 2}}>
                {hasSubgroups ? (open ? <ArrowDropDownIcon/> : <ArrowRightIcon/>) : <div style={{width: 24}}/>}
                <ListItemIcon>
                    <DomainIcon/>
                </ListItemIcon>
                <ListItemText primary={group.title}/>
                <ListItemIcon>
                    <ActionMenu/>
                </ListItemIcon>

            </ListItemButton>


            <Collapse in={open} timeout='auto' unmountOnExit>
                <List component='div' disablePadding sx={{pl: 4}}>
                    {group.groups.map((subgroup: any) => (
                        <GroupItem key={subgroup.id} group={subgroup}/>
                    ))}
                </List>
            </Collapse>

            {group.users.map((el: any) => {
                return (
                    <Collapse in={open} timeout='auto' unmountOnExit>
                        <List component="div">
                            <ListItemButton sx={{pl: 9}}>
                                <ListItemIcon>
                                    <CoPresentIcon/>
                                </ListItemIcon>
                                <ListItemText primary={el.username}/>
                            </ListItemButton>
                        </List>
                    </Collapse>
                )
            })}

            {group.devices.map((el: any) => {
                return (
                    <Collapse in={open} timeout='auto' unmountOnExit>
                        <List component="div">
                            <ListItemButton sx={{pl: 9}}>
                                <ListItemIcon>
                                    <ScreenLockPortraitIcon/>
                                </ListItemIcon>
                                <ListItemText primary={el.title}/>
                            </ListItemButton>
                        </List>
                    </Collapse>
                )
            })}


        </>
    );
};

const Group = () => {
    const group = useSelector(groupSelector)


    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(getListGroup())
    }, []);

    return (
        <PageContainer>
            <Backdrop sx={(theme) => ({color: '#fff', zIndex: theme.zIndex.drawer + 1})} open={group.loading}>
                <CircularProgress color="inherit"/>
            </Backdrop>

            <List sx={{width: '100%', maxWidth: 360}} component="nav">
                {group.structureGroups.map((group) => (
                    <GroupItem key={group.id} group={group}/>
                ))}
            </List>
        </PageContainer>
    );
};

export default Group;