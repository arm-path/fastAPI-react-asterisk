import * as React from 'react'
import {AppProvider, Navigation, Router} from '@toolpad/core/AppProvider'
import Group from './Group/Group'
import MapsHomeWorkRoundedIcon from '@mui/icons-material/MapsHomeWorkRounded'
import PeopleOutlineRoundedIcon from '@mui/icons-material/PeopleOutlineRounded'
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded'
import DialerSipRoundedIcon from '@mui/icons-material/DialerSipRounded'
import SipRoundedIcon from '@mui/icons-material/SipRounded'
import TaskRoundedIcon from '@mui/icons-material/TaskRounded'
import PersonIcon from '@mui/icons-material/Person'
import Chip from '@mui/material/Chip'
import CallIcon from '@mui/icons-material/Call'
import CallMadeIcon from '@mui/icons-material/CallMade'
import CallReceivedIcon from '@mui/icons-material/CallReceived'
import {useSelector} from 'react-redux';
import {appSelector} from '../../../redux/selectors';
import {DashboardLayout} from '@toolpad/core/DashboardLayout';
import User from './User/User';
import Device from './Device/Device'


const installerNavigation: Navigation = [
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
]


const userNavigation: Navigation = [
    {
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
    }
]


const useBaseRouter = (initialPath: string): Router => {
    const [pathname, setPathname] = React.useState(initialPath)
    const router = React.useMemo(() => {
        return {
            pathname,
            searchParams: new URLSearchParams(),
            navigate: (path: string | URL) => setPathname(String(path)),
        };
    }, [pathname])

    return router
}

const BaseContainer = () => {

    const app = useSelector(appSelector)
    const navigation = installerNavigation
    const router = useBaseRouter('')

    const branding = {
        title: app.title,
        homeUrl: app.homeUrl,
    }

    return (
        <AppProvider
            navigation={navigation}
            router={router}
            branding={branding}>

            <DashboardLayout>
                {
                    router.pathname === '/groups' ? <Group basePage={true}/> :
                        router.pathname === '/users' ? <User/> :
                            router.pathname === '/devices' ? <Device/> : ''
                }

            </DashboardLayout>

        </AppProvider>
    )
}


export default BaseContainer