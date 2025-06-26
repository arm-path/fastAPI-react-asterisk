import React from 'react'
import {Route, Routes} from 'react-router'
import './App.css'
import Header from './components/Header/Header'
import Registration from './components/App/Auth/Registration/Registration'
import Authentication from './components/App/Auth/Authentication/Authentication'
import Activation from './components/App/Auth/Activation/Activation'

function App() {
    return (
        <div className='App'>
            <Header/>
            <div className='content'>
                <Routes>
                    <Route path='/registration' element={<Registration/>}/>
                    <Route path='/authentication' element={<Authentication/>}/>
                    <Route path='/user/activation/:token' element={<Activation/>}/>
                </Routes>

            </div>
        </div>
    );
}

export default App;
