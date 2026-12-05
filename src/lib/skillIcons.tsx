import type { ReactNode } from 'react'
import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaDocker,
  FaFigma,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJs,
  FaLinux,
  FaNodeJs,
  FaPython,
  FaReact,
} from 'react-icons/fa6'
import { SiNextdotjs, SiTailwindcss, SiTypescript } from 'react-icons/si'

/**
 * Ikon skill dicocokkan dari nama di src/data/content.ts.
 * Nama yang tidak dikenali memakai ikon kode umum.
 */
export function skillIcon(name: string): ReactNode {
  const key = name.toLowerCase()
  const has = (...parts: string[]) => parts.some((part) => key.includes(part))

  if (has('typescript', 'ts')) return <SiTypescript aria-hidden="true" />
  if (has('javascript', 'js')) return <FaJs aria-hidden="true" />
  if (has('next')) return <SiNextdotjs aria-hidden="true" />
  if (has('react')) return <FaReact aria-hidden="true" />
  if (has('tailwind')) return <SiTailwindcss aria-hidden="true" />
  if (has('css')) return <FaCss3Alt aria-hidden="true" />
  if (has('html')) return <FaHtml5 aria-hidden="true" />
  if (has('node')) return <FaNodeJs aria-hidden="true" />
  if (has('python')) return <FaPython aria-hidden="true" />
  if (has('java')) return <FaJava aria-hidden="true" />
  if (has('git')) return <FaGitAlt aria-hidden="true" />
  if (has('figma', 'design', 'ui')) return <FaFigma aria-hidden="true" />
  if (has('sql', 'database', 'data', 'mysql')) return <FaDatabase aria-hidden="true" />
  if (has('docker')) return <FaDocker aria-hidden="true" />
  if (has('linux')) return <FaLinux aria-hidden="true" />

  return <FaCode aria-hidden="true" />
}
