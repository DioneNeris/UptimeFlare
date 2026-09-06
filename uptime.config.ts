// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // Title for your status page
  title: "Zelo Status",
  // Links shown at the header of your status page, could set `highlight` to `true`
  links: [
    { link: 'https://zelo.hotelpousadacentral.com.br', label: 'Zelo App' },
    { link: 'mailto:suporte@hotelpousadacentral.com.br', label: 'Suporte', highlight: true },
  ],
}

const workerConfig: WorkerConfig = {
  // Define all your monitors here
  monitors: [
    {
      id: 'zelo_frontend',
      name: 'Zelo Web App',
      method: 'GET',
      target: 'https://zelo.hotelpousadacentral.com.br',
      tooltip: 'Página inicial do sistema',
      statusPageLink: 'https://zelo.hotelpousadacentral.com.br',
      timeout: 10000,
    },
    {
      id: 'zelo_backend',
      name: 'Zelo API (PocketBase)',
      method: 'GET',
      target: 'https://zelo-db.hotelpousadacentral.com.br/api/health',
      tooltip: 'Backend e Banco de Dados',
      statusPageLink: 'https://zelo-db.hotelpousadacentral.com.br/_/',
      timeout: 10000,
      expectedCodes: [200],
    },
  ],
  notification: {
    timeZone: 'America/Fortaleza',
    gracePeriod: 3,
    webhook: {
      url: 'https://SUA_URL_DA_EVOLUTION/message/sendText/SUA_INSTANCIA',
      method: 'POST',
      headers: {
        'apikey': 'SUA_API_KEY_DA_EVOLUTION',
        'Content-Type': 'application/json'
      },
      payloadType: 'json',
      payload: {
        number: '5585999999999', // Substitua pelo seu número com DDI e DDD
        text: '🚨 *Alerta Zelo Status*\n\n$MSG',
      },
    }
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
