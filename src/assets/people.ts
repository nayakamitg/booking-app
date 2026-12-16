import manImg from './img/person-man.png'
import curlyImg from './img/person-man-curly.png'
import asianImg from './img/person-woman-asian.png'
import blondeImg from './img/person-woman-blonde.png'
import laceImg from './img/person-woman-lace.png'

/**
 * Photos behind the Figma "Avatars People" component set, each on its tinted circle.
 * Variant numbers from the design: priya=21, rohan=3, kabir=6, ananya=10, meera=20.
 * Photo + tint checked against the rendered Figma frame (C1).
 */
export const PEOPLE = {
  priya: { src: asianImg, bg: '#fde6ce' },
  rohan: { src: curlyImg, bg: '#c6ece4' },
  kabir: { src: manImg, bg: '#ded6fc' },
  ananya: { src: laceImg, bg: '#c6ece4' },
  meera: { src: blondeImg, bg: '#ded6fc' },
} as const

export type PersonKey = keyof typeof PEOPLE
