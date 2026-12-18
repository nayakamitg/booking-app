import { PEOPLE, type PersonKey } from '../../assets/people'

type PhotoProps = {
  person?: PersonKey
  size?: number
  className?: string
  src?: string
}

export function PhotoAvatar({ person, size = 24, className = '' }: PhotoProps) {
  if (!person) return null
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
export function ImageAvatar({ src, size = 24, className = '' }: PhotoProps) {
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

type InitialProps = {
  initials: string
  size?: number
  className?: string
}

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
