import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/inter'
import App from './app/App'
import { LocalTaskRepository } from './features/tasks/data/LocalTaskRepository'
import { registerServiceWorker } from './pwa/registerServiceWorker'
import './styles.css'

const taskRepository = new LocalTaskRepository()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App taskRepository={taskRepository} />
  </React.StrictMode>,
)

registerServiceWorker()
