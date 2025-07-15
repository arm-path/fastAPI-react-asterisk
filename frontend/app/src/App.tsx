import React from 'react'
import {Route, Routes} from 'react-router'
import './App.css'
import Registration from './components/App/Auth/Registration/Registration'
import Authentication from './components/App/Auth/Authentication/Authentication'
import Activation from './components/App/Auth/Activation/Activation'
import BaseContainer from './components/App/Base/BaseContainer'

function App() {
    return (
        <div className='App'>
            <div className='content'>
                <Routes>
                    <Route path='/registration' element={<Registration/>}/>
                    <Route path='/authentication' element={<Authentication/>}/>
                    <Route path='/user/activation/:token' element={<Activation/>}/>
                    <Route path='/' element={<BaseContainer/>}/>
                </Routes>

            </div>
        </div>
    );
}

export default App;
