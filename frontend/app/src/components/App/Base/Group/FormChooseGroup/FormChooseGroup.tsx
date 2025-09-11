import React, {ChangeEvent, useState} from 'react'
import Drawer from '@mui/material/Drawer'
import Paper from '@mui/material/Paper'
import {IconButton, InputBase, ListItem} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn'
import ListItemText from '@mui/material/ListItemText'

import GroupChoices from '../../User/FormUser/GroupChoices/GroupChoices'
import {ChoicesGroup} from '../../User/FormUser/FormUser'


type PropsType = {
    groups: ChoicesGroup[]
    setGroups: (groups: ChoicesGroup[]) => void
    isOnly: boolean
}

const FormChooseGroup = ({groups, setGroups, isOnly}: PropsType) => {

    const [openChoiceGroup, setOpenChoiceGroup] = useState(false)
    const [groupIds, setGroupIds] = useState<ChoicesGroup[]>([])

    const handleChoiceGroup = (
        event: ChangeEvent<HTMLInputElement>, groupId: number, groupTitle: string) => {
        const checked = event.target.checked;
        if (checked) {
            if (isOnly) {
                setGroupIds([{id: groupId, title: groupTitle}])
            } else {
                setGroupIds(prev => {
                    if (prev.some(group => group.id === groupId)) return prev
                    return [...prev, {id: groupId, title: groupTitle}]
                })
            }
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

    const handleDeleteGroup = (groupId: number) => {
        const groupsAfterDeleted = groups.filter(group => group.id !== groupId)
        setGroups(groupsAfterDeleted)
    }

    const openDialogChoicesGroup = () => {
        setGroupIds([...groups])
        setOpenChoiceGroup(true)
    }

    const toggleDrawer = (newOpen: boolean) => () => {
        setOpenChoiceGroup(newOpen)
    }

    return (
        <>
            <Paper
                component='form'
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
                                    <DoDisturbOnIcon
                                        color='error'
                                        onClick={() => handleDeleteGroup(group.id)}
                                    />
                                </ListItemIcon>
                                <ListItemText primary={group.title}/>
                            </ListItemButton>
                        </ListItem>
                    )
                })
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
        </>
    )
}

export default FormChooseGroup