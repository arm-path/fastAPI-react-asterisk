import {ReactElement} from 'react'

import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'


type PropsType = {
    open: boolean
    handleClose: () => void
    form: ReactElement | null
}


const DialogComponent = (props: PropsType) => {

    const handleClose = () => {
        props.handleClose();
    }

    return (
        <Dialog open={props.open} onClose={handleClose} sx={{zIndex: 10000}}>
            <DialogContent>
                {props.form}
            </DialogContent>
        </Dialog>
    )
}

export default DialogComponent