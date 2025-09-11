import * as React from 'react'
import {ChangeEvent} from 'react'
import {Button} from '@mui/material'
import Box from '@mui/material/Box'

import Group from '../../../Group/Group'
import {ChoicesGroup} from '../FormDevice'


type propsType = {
    groupIds: ChoicesGroup[]
    handleChoiceGroup: (event: ChangeEvent<HTMLInputElement>, groupID: number, groupTitle: string) => void
    handleCancelChoiceGroup: () => void
    handleConfirmChoiceGroup: () => void
}


const GroupChoices = (
    {groupIds, handleChoiceGroup, handleCancelChoiceGroup, handleConfirmChoiceGroup}: propsType) => {
    return (
        <Box sx={{minHeight: 300}} role='presentation'>
            <Group basePage={false} groupIds={groupIds} handleChoiceGroup={handleChoiceGroup}/>
            <div style={{textAlign: 'right', paddingRight: '30px', paddingBottom: '8px'}}>
                <Button color='error' onClick={handleCancelChoiceGroup}>Отменить</Button>
                <Button color='success' onClick={handleConfirmChoiceGroup}>Подтвердить</Button>
            </div>
        </Box>
    )
}

export default GroupChoices