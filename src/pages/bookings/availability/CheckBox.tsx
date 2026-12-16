import { CheckIcon } from '@phosphor-icons/react'

type CheckBoxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  /** 20 = day row checkbox (C5), 18 = popover option (C26). */
  size?: 20 | 18
  disabled?: boolean
  label?: string
  id?: string
}

/**
 * Native checkbox styled like Figma "Checkbox"/"cb": black fill + white check when on,
 * white with a #d8d5cf border when off, #f3f2f0 when disabled (C26b "Same hours").
 */
export function CheckBox({ checked, onChange, size = 20, disabled = false, label, id }: CheckBoxProps) {
  const border = size === 20 ? 'border-[1.5px]' : 'border'
  const look = disabled
    ? `${border} border-[#d8d5cf] bg-[#f3f2f0] cursor-not-allowed`
    : checked
      ? 'bg-ink-strong hover:bg-[#2c2b33] cursor-pointer'
      : `${border} border-[#d8d5cf] bg-white hover:border-[#a09fa8] cursor-pointer`

  return (
    <span className="relative flex shrink-0" style={{ width: size, height: size }}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={label}
        onChange={(e) => onChange(e.target.checked)}
        className={`m-0 size-full appearance-none rounded-[5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong ${look}`}
      />
      {checked && (
        <CheckIcon
          size={size === 20 ? 13 : 12}
          color={disabled ? '#8a8a96' : '#ffffff'}
          className="pointer-events-none absolute inset-0 m-auto"
        />
      )}
    </span>
  )
}
