import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client'
import {store} from './redux/store'
import App from './App'
import React from 'react'
import { BrowserRouter} from 'react-router-dom'
import { Provider } from 'react-redux'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

<ToastContainer
  position="top-right"
  autoClose={3000}
/>

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
          <ToastContainer
    position="top-right"
    autoClose={3000}
  />
      </BrowserRouter>
    </Provider>
  </StrictMode>
)

