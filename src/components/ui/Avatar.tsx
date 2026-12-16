import { PEOPLE, type PersonKey } from '../../assets/people'

type PhotoProps = {
  person: PersonKey
  size?: number
  className?: string
}

/** Round photo avatar (Figma: "Avatars People"). */
export function PhotoAvatar({ person, size = 24, className = '' }: PhotoProps) {
  return (
    <img
      src={PEOPLE[person].src}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 rounded-full object-cover ${className}`}
      style={{ width: size, height: size, backgroundColor: PEOPLE[person].bg }}
    />
  )
}

type InitialProps = {
  initials: string
  size?: number
  className?: string
}

/** Dark circle with initials (Figma: "Avatars", Type=Initial Name, fill #2b2b2b). */
export function InitialAvatar({ initials, size = 32, className = '' }: InitialProps) {
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] font-manrope font-semibold text-white ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.375) }}
    >
      {initials}
    </span>
  )
}
