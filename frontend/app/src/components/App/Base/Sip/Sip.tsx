import React, {useState} from 'react'
import {PageContainer} from '@toolpad/core/PageContainer'
import {Alert} from '@mui/material'

import ListSip from './ListSip/ListSip'


const Sip = () => {

    const [message, setMessage] = useState<string>('')

    return (
        <PageContainer>
            {message && <Alert severity='success'>{message}</Alert>}
            <br/>
            <ListSip handleSuccessMessage={(msg: string) => setMessage(msg)}/>
        </PageContainer>
    )
}


export default Sip