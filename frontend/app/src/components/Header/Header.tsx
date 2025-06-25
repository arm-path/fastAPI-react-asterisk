import {Component} from 'react'
import classes from './Header.module.css'

const Header = () => {
    return (
        <div className={classes.container}>
            <div className={classes.logo}>
                SITE
            </div>
            <div className={classes.actions}>

            </div>
        </div>
    )
}


export default Header