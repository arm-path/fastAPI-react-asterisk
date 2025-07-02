import * as React from 'react'
import {createSlice} from '@reduxjs/toolkit'

import {Navigation} from '@toolpad/core/AppProvider'
import MapsHomeWorkRoundedIcon from '@mui/icons-material/MapsHomeWorkRounded'
import PeopleOutlineRoundedIcon from '@mui/icons-material/PeopleOutlineRounded'
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded'
import DialerSipRoundedIcon from '@mui/icons-material/DialerSipRounded'
import SipRoundedIcon from '@mui/icons-material/SipRounded'
import TaskRoundedIcon from '@mui/icons-material/TaskRounded'
import CallMadeIcon from '@mui/icons-material/CallMade'
import CallReceivedIcon from '@mui/icons-material/CallReceived'
import PersonIcon from '@mui/icons-material/Person'
import CallIcon from '@mui/icons-material/Call'
import Chip from '@mui/material/Chip'


type initialState = {
    installer: Navigation,
    user: Navigation
}


const initialState: initialState = {
    installer: [
        {
            kind: 'header',
            title: 'Управление пользователями',
        },
        {
            segment: 'groups',
            title: 'Группа объектов',
            icon: <MapsHomeWorkRoundedIcon/>,
        },
        {
            segment: 'users',
            title: 'Пользователи',
            icon: <PeopleOutlineRoundedIcon/>,
        },
        {
            kind: 'divider',
        },
        {
            kind: 'header',
            title: 'Управление устройствами',
        },
        {
            segment: 'devices',
            title: 'Устройства',
            icon: <DevicesRoundedIcon/>,
        },
        {
            kind: 'header',
            title: 'Телефония',
        },
        {
            segment: 'sip',
            title: 'Виртуальные номера',
            icon: <DialerSipRoundedIcon/>,
            children: [
                {
                    segment: 'endpoints',
                    title: 'Endpoints',
                    icon: <SipRoundedIcon/>,
                },
                {
                    segment: 'aors',
                    title: 'Aors',
                    icon: <SipRoundedIcon/>,
                },
                {
                    segment: 'Auths',
                    title: 'Auths',
                    icon: <SipRoundedIcon/>,
                },
            ],
        },
        {
            kind: 'header',
            title: 'Настройки',
        },

        {
            segment: 'audit',
            title: 'Аудит системы',
            icon: <TaskRoundedIcon/>,
        },
    ],
    user: [{
        segment: 'contacts',
        title: 'Контакты и устройства',
        icon: <PersonIcon/>,
        action: <Chip label={7} color="primary" size='small'/>,
    },
        {
            segment: 'calls',
            title: 'Вызовы',
            icon: <CallIcon/>,

            children: [{
                segment: 'made',
                title: 'Входящие',
                icon: <CallMadeIcon/>,
                action: <Chip label={12} color='success' size='small'/>,
            },
                {
                    segment: 'received',
                    title: 'Исходящие',
                    icon: <CallReceivedIcon/>,
                    action: <Chip label={4} color='error' size='small'/>,
                },],
        }]
}

const navigationSlice = createSlice({
    name: 'navigation',
    initialState,
    reducers: {}
})


export default navigationSlice.reducer