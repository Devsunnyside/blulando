import { createContext, useContext } from 'react'

export type ModalKind = 'join' | 'partner' | 'login'
export type ModalOptions = { role?: string }

export const ModalContext = createContext<(kind: ModalKind, opts?: ModalOptions) => void>(() => {})

export const useModal = () => useContext(ModalContext)
