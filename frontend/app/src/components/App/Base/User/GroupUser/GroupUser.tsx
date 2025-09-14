import React, {MouseEvent} from 'react'
import Collapse from '@mui/material/Collapse'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import ListItemIcon from '@mui/material/ListItemIcon'
import CoPresentIcon from '@mui/icons-material/CoPresent'

import ActionUserMenu from '../ActionMenu/ActionMenu'
import {UserInGroups} from '../../../../../redux/slices/userSlice'


type PropsType = {
    user: UserInGroups,
    group_id: number
    isOpen: boolean,
    handleCreatedGroup: (msg: string) => void
}

const GroupUser = ({user, group_id, isOpen, handleCreatedGroup}: PropsType) => {
    return (
        <Collapse in={isOpen} timeout='auto' unmountOnExit>
            <List component='div'>
                <ListItemButton sx={{pl: 9, maxWidth: 380}}>
                    <ListItemIcon>
                        <CoPresentIcon/>
                    </ListItemIcon>
                    <ListItemText primary={user.username}/>
                    <ListItemIcon onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                                  onMouseDown={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                        <ActionUserMenu handleCreatedGroup={handleCreatedGroup} user={user} group_id={group_id}/>
                    </ListItemIcon>
                </ListItemButton>
            </List>
        </Collapse>
    )
}


export default GroupUser