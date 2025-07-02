import * as React from 'react'
import {AppProvider, Router} from '@toolpad/core/AppProvider'
import {DashboardLayout} from '@toolpad/core/DashboardLayout'
import {PageContainer} from '@toolpad/core/PageContainer'
import {useSelector} from 'react-redux'

import {navigationSelector} from '../../../redux/selectors'


const useBaseRouter = (initialPath: string): Router => {
    const [pathname, setPathname] = React.useState(initialPath);
    const router = React.useMemo(() => {
        return {
            pathname,
            searchParams: new URLSearchParams(),
            navigate: (path: string | URL) => setPathname(String(path)),
        };
    }, [pathname])

    return router
}


const Base = (props: any) => {
    const {window} = props

    const navigation = useSelector(navigationSelector)
    const router = useBaseRouter('/dashboard');

    const baseWindow = window ? window() : undefined;


    return (
        <AppProvider
            navigation={navigation.installer}
            router={router}
            branding={{
                logo: <img src='https://mui.com/static/logo.png' alt='MUI logo'/>,
                title: 'MUI',
                homeUrl: '/',
            }}

            window={baseWindow}
        >
            <DashboardLayout>
                <PageContainer>

                </PageContainer>
            </DashboardLayout>
        </AppProvider>
    )
}


export default Base