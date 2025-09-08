import * as React from 'react'
import {Button} from '@mui/material'
import Box from '@mui/material/Box'

import Group from '../../../Group/Group'


const GroupChoices = () => {
    return (
        <Box sx={{minHeight: 300}} role='presentation'>
            <Group basePage={false}/>
            <div style={{textAlign: 'right', paddingRight: '30px', paddingBottom: '8px'}}>
                <Button color="error">Отменить</Button>
                <Button color="success">Подтвердить</Button>
            </div>
        </Box>
    )
}

export default GroupChoices