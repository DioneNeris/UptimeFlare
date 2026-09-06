// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

// Função auxiliar para recuperar variáveis de ambiente no Cloudflare (globalThis.env)
// ou durante o build time do Node (process.env)
const getEnv = (key: string) => {
  // @ts-ignore
  if (typeof globalThis !== 'undefined' && globalThis.env && globalThis.env[key]) {
    // @ts-ignore
    return globalThis.env[key]
  }
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key]
  }
  return ''
}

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
      // URL recuperada das variáveis de ambiente da Cloudflare (EVOLUTION_API_URL)
      // Ex: https://api.sua-evolution.com/message/sendText/SUA_INSTANCIA
      url: getEnv('EVOLUTION_API_URL'),
      method: 'POST',
      headers: {
        // Chave invisível protegida na nuvem
        'apikey': getEnv('EVOLUTION_API_KEY'),
        'Content-Type': 'application/json'
      },
      payloadType: 'json',
      payload: {
        // Número também oculto do código-fonte público
        number: getEnv('WHATSAPP_NUMBER'),
        text: '🚨 *Alerta Zelo Status*\n\n$MSG',
      },
    }
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
