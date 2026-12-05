import type { ReactNode } from 'react'
import {
  FiMail,
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMapPin,
  FiDownload,
  FiArrowUpRight,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa6'

/** Ikon kontak berdasarkan nama di src/data/content.ts. */
export function contactIcon(name: string): ReactNode {
  switch (name) {
    case 'email':
      return <FiMail aria-hidden="true" />
    case 'instagram':
      return <FiInstagram aria-hidden="true" />
    case 'github':
      return <FiGithub aria-hidden="true" />
    case 'linkedin':
      return <FiLinkedin aria-hidden="true" />
    case 'whatsapp':
      return <FaWhatsapp aria-hidden="true" />
    case 'location':
      return <FiMapPin aria-hidden="true" />
    case 'cv':
      return <FiDownload aria-hidden="true" />
    case 'arrow':
      return <FiArrowUpRight aria-hidden="true" />
    default:
      return <FiArrowUpRight aria-hidden="true" />
  }
}
