import { HocuspocusProvider } from '@hocuspocus/provider'
import * as Y from 'yjs'

const SERVER_ID = 'WZzsJDXJ'
const JWT_TOKEN = import.meta.env.VITE_JWT_TOKEN

export interface ProviderOptions {
  docName: string
  userName: string
  onSynced?: () => void
}

export function createHocuspocusProvider(options: ProviderOptions) {
  const { docName, userName, onSynced } = options

  const ydoc = new Y.Doc()

  const provider = new HocuspocusProvider({
    url: `wss://collab.addmultiplayer.eu/${SERVER_ID}`,
    name: docName,
    document: ydoc,
    token: JWT_TOKEN,
    onSynced: () => {
      onSynced?.()
    },
  })


  return {
    provider,
    ydoc,
    destroy: () => {
      provider.destroy()
      ydoc.destroy()
    },
  }
}