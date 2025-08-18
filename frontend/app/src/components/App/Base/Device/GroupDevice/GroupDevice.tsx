import React from 'react'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ScreenLockPortraitIcon from '@mui/icons-material/ScreenLockPortrait'
import ListItemText from '@mui/material/ListItemText'
import Collapse from '@mui/material/Collapse'


export type DeviceInGroupType = {
    id: number,
    title: string,
}


type PropsType = {
    device: DeviceInGroupType,
    isOpen: boolean,
}


const GroupDevice = ({device, isOpen}: PropsType) => {
    return (
        <Collapse in={isOpen} timeout='auto' unmountOnExit>
            <List component='div'>
                <ListItemButton sx={{pl: 9}}>
                    <ListItemIcon>
                        <ScreenLockPortraitIcon/>
                    </ListItemIcon>
                    <ListItemText primary={device.title}/>
                </ListItemButton>
            </List>
        </Collapse>
    )
}


export default GroupDevice