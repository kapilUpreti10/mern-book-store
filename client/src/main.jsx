import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import {Provider} from 'react-redux'
import {PersistGate} from 'redux-persist/integration/react'
import {Store,persistor} from './utils/redux/store/Store.js'
import ThemeProvider from './components/ThemeProvider.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PersistGate persistor={persistor}>
      <Provider store={Store}>
            <App />
      </Provider>
    </PersistGate>
  </React.StrictMode>,
)
