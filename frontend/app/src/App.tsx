import React from 'react'
import './App.css'
import Header from './components/Header/Header'
import Registration from './components/App/Auth/Registration/Registration'
import Authentication from './components/App/Auth/Authentication/Authentication'

function App() {
    return (
        <div className='App'>
            <Header/>
            <div className='content'>
                <Registration/>
            </div>
        </div>
    );
}

export default App;
