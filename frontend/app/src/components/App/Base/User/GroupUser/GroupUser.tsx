import React, {MouseEvent} from 'react'
import Collapse from '@mui/material/Collapse'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import CoPresentIcon from '@mui/icons-material/CoPresent'
import ListItemText from '@mui/material/ListItemText'

import ActionUserMenu from '../ActionMenu/ActionMenu'


export type UserInGroupType = {
    id: number,
    username: string,
}

type PropsType = {
    user: UserInGroupType,
    isOpen: boolean,
}

const GroupUser = ({user, isOpen}: PropsType) => {
    return (
        <Collapse in={isOpen} timeout='auto' unmountOnExit>
            <List component='div'>
                <ListItemButton sx={{pl: 9}}>
                    <ListItemIcon>
                        <CoPresentIcon/>
                    </ListItemIcon>
                    <ListItemText primary={user.username}/>
                    <ListItemIcon onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                                  onMouseDown={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                        <ActionUserMenu user={user}/>
                    </ListItemIcon>
                </ListItemButton>
            </List>
        </Collapse>
    )
}


export default GroupUser