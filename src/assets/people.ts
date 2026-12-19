import manImg from '@/assets/img/person-man.png'
import curlyImg from '@/assets/img/person-man-curly.png'
import asianImg from '@/assets/img/person-woman-asian.png'
import blondeImg from '@/assets/img/person-woman-blonde.png'
import laceImg from '@/assets/img/person-woman-lace.png'

export const PEOPLE = {
  priya: { src: asianImg, bg: '#fde6ce' },
  rohan: { src: curlyImg, bg: '#c6ece4' },
  kabir: { src: manImg, bg: '#ded6fc' },
  ananya: { src: laceImg, bg: '#c6ece4' },
  meera: { src: blondeImg, bg: '#ded6fc' },
} as const

export type PersonKey = keyof typeof PEOPLE
