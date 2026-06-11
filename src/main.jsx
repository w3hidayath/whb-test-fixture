import React from 'react'
import { createRoot } from 'react-dom/client'
function App(){ return React.createElement('h1', null, 'Hello from WebHash Pro build test') }
createRoot(document.getElementById('root')).render(React.createElement(App))
