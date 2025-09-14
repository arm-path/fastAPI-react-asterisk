import React, {MouseEvent} from 'react'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ScreenLockPortraitIcon from '@mui/icons-material/ScreenLockPortrait'
import ListItemText from '@mui/material/ListItemText'
import Collapse from '@mui/material/Collapse'
import ActionDeviceMenu from '../../Device/ActionMenu/ActionMenu'


export type DeviceInGroupType = {
    id: number,
    title: string,
}


type PropsType = {
    device: DeviceInGroupType,
    group_id: number
    handleCreatedGroup: (msg: string) => void
    isOpen: boolean
}


const GroupDevice = ({device, group_id, handleCreatedGroup, isOpen}: PropsType) => {
    return (
        <Collapse in={isOpen} timeout='auto' unmountOnExit>
            <List component='div'>
                <ListItemButton sx={{pl: 9, maxWidth: 380}}>
                    <ListItemIcon>
                        <ScreenLockPortraitIcon/>
                    </ListItemIcon>
                    <ListItemText primary={device.title}/>
                    <ListItemIcon onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                                  onMouseDown={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                        <ActionDeviceMenu
                            device={{id: device.id}}
                            group_id={group_id}
                            handleCreatedGroup={handleCreatedGroup}
                        />
                    </ListItemIcon>
                </ListItemButton>
            </List>
        </Collapse>
    )
}


export default GroupDevice