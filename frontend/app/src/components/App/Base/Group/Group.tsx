import React, {MouseEvent, useEffect, useState} from 'react'
import {useSelector} from 'react-redux'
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
import {Alert, Box, Button} from '@mui/material'

import {createdUpdatedReducer, getListGroup, StructureGroup} from '../../../../redux/slices/groupSlice'
import {useAppDispatch} from '../../../../redux/hooks'
import {groupFormSelector, groupSelector} from '../../../../redux/selectors'
import ActionMenu from './ActionMenu/ActionMenu'
import DialogComponent from '../../Dialog/Dialog';
import FormGroup from './FormGroup/FormGroup';


type PropsType = {
    group: StructureGroup
}


const GroupItem = ({group}: PropsType) => {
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
                <ListItemIcon onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                              onMouseDown={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                    <ActionMenu group={group}/>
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
                        <List component='div'>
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
    }, [])

    const [openDialog, setOpenDialog] = useState(false)

    const formGroup = useSelector(groupFormSelector)

    if (formGroup.success.done) {
        if (openDialog) {
            setOpenDialog(false)

            dispatch(createdUpdatedReducer())
            dispatch(getListGroup())
        }
    }

    return (
        <PageContainer>
            <Backdrop sx={{color: '#fff'}} open={group.loading}>
                <CircularProgress color='inherit'/>
            </Backdrop>
            {formGroup.success.message &&
                <Alert severity="success" sx={{marginBottom: '1rem'}}>
                    {formGroup.success.message}
                </Alert>
            }
            <Box sx={{textAlign: 'left'}}>
                <Button onClick={() => setOpenDialog(true)} variant="outlined">
                    Новая группа
                </Button>
            </Box>

            <List sx={{width: '100%', maxWidth: 360}} component='nav'>
                {group.structureGroups.map((group) => (
                    <GroupItem key={group.id} group={group}/>
                ))}
            </List>
            <DialogComponent
                open={openDialog}
                handleClose={() => setOpenDialog(false)}
                form={
                    <FormGroup
                        title=''
                        logical_address={0}
                        group_id={0}
                        action='ADD'/>
                }
            />
        </PageContainer>
    );
};

export default Group;