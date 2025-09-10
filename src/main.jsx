// main.jsx - React 앱의 시작점
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// HTML의 <div id="root">에 React 앱을 연결
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
