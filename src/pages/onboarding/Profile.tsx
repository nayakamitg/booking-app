import { WarningIcon } from '@phosphor-icons/react'
import { useRef, useState, type ReactNode } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import samplePhoto from '../../assets/img/profile-photo.jpg'
import { AuthShell } from '../../components/auth/AuthShell'
import { PrimaryButton } from '../../components/ui/Button'
import { FieldError, TextField } from '../../components/ui/TextField'
import { TAKEN_USERNAMES, updateFlow, useAuthFlow } from '../../lib/authFlow'
import { CropPhotoModal } from './CropPhotoModal'

type PhotoError = 'required' | 'too-large' | null
type Crop = { status: 'ready'; src: string } | { status: 'failed' } | null

const MAX_BYTES = 5 * 1024 * 1024
const PHOTO_ERRORS: Record<Exclude<PhotoError, null>, string> = {
  required: 'A profile photo is required',
  'too-large': 'This file is too large. Please use a PNG or JPG under 5MB.',
}

/** Suggestions shown under a taken username (Figma: aanya.kapoor · aanya_k · itsaanya). */
function suggestionsFor(username: string, first: string, last: string) {
  const base = (first || username).toLowerCase().replace(/[^a-z0-9]/g, '') || username
  const l = last.toLowerCase().replace(/[^a-z0-9]/g, '')
  const list = [l ? `${base}.${l}` : `${base}.official`, `${base}_${l ? l[0] : 'x'}`, `its${base}`]
  return list.filter((s) => !TAKEN_USERNAMES.includes(s))
}

/**
 * 3f — Profile Completion (PRO-001 / PRO-002) with photo upload + crop.
 * Deep links (?state=): filled, photo, error-photo, error-file, error-username, crop, crop-failed.
 */
export default function Profile() {
  const navigate = useNavigate()
  const flow = useAuthFlow()
  const [params] = useSearchParams()
  const demo = params.get('state')
  const prefilled = !!demo

  const [first, setFirst] = useState(prefilled ? 'Aanya' : flow.firstName)
  const [last, setLast] = useState(prefilled ? 'Kapoor' : flow.lastName)
  const [username, setUsername] = useState(prefilled ? 'aanya' : flow.username)
  const [photo, setPhoto] = useState(demo === 'photo' ? samplePhoto : prefilled ? '' : flow.photo)
  const [photoError, setPhotoError] = useState<PhotoError>(
    demo === 'error-photo' ? 'required' : demo === 'error-file' ? 'too-large' : null,
  )
  const [usernameTaken, setUsernameTaken] = useState(demo === 'error-username')
  const [crop, setCrop] = useState<Crop>(
    demo === 'crop' ? { status: 'ready', src: samplePhoto } : demo === 'crop-failed' ? { status: 'failed' } : null,
  )
  const fileRef = useRef<HTMLInputElement>(null)

  const pickFile = () => fileRef.current?.click()

  const onFile = (file: File | undefined) => {
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > MAX_BYTES) {
      setPhotoError('too-large')
      setCrop(null)
      return
    }
    const reader = new FileReader()
    reader.onerror = () => setCrop({ status: 'failed' })
    reader.onload = () => {
      const src = String(reader.result)
      const probe = new Image()
      probe.onload = () => setCrop({ status: 'ready', src })
      probe.onerror = () => setCrop({ status: 'failed' })
      probe.src = src
    }
    reader.readAsDataURL(file)
  }

  const filled = first.trim() && last.trim() && username.trim()
  const tone = photoError ? 'muted' : photo ? 'brand' : 'dark'

  const submit = () => {
    if (!filled) return
    const missingPhoto = !photo
    const taken = TAKEN_USERNAMES.includes(username.trim().toLowerCase())
    if (missingPhoto) setPhotoError('required')
    setUsernameTaken(taken)
    if (missingPhoto || taken || photoError) return
    updateFlow({ firstName: first.trim(), lastName: last.trim(), username: username.trim(), photo })
    navigate('/onboarding/website')
  }

  return (
    <AuthShell top={222}>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="animate-pop-in flex w-[440px] max-w-full flex-col items-center gap-6 rounded-[16px] border border-line bg-white px-10 py-12 shadow-[0_4px_16px_rgba(0,0,0,0.06)] max-sm:gap-5 max-sm:px-5 max-sm:py-8"
      >
        <h1 className="text-center font-inter text-[28px] leading-[34px] font-bold text-ink max-sm:text-[24px] max-sm:leading-[30px]">
          Complete your profile
        </h1>
        <p className="text-center font-inter text-[14px] leading-[17px] text-muted">This is how fans will see you.</p>

        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={(e) => {
            onFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />

        {photo ? (
          <div className="flex w-[90px] flex-col items-center gap-[6px]">
            <div className="relative size-[90px]">
              <img src={photo} alt="Profile" className="absolute top-0 left-0 size-[85px] rounded-full object-cover" />
            </div>
            <button
              type="button"
              onClick={pickFile}
              className="font-inter text-[13px] leading-4 font-medium text-muted underline outline-none hover:text-ink focus-visible:text-ink"
            >
              Replace Photo
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={pickFile}
            aria-label="Upload profile photo"
            className="group relative size-[90px] rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ink/20 focus-visible:ring-offset-2"
          >
            <span
              className={`flex size-[90px] items-center justify-center rounded-full bg-[#d9d9d9] transition-colors group-hover:bg-[#cfcfcf] ${
                photoError ? 'border-2 border-danger-soft' : ''
              }`}
            >
              <svg width="45" height="45" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M10 14H14C16.7614 14 19 16.2386 19 19V20C19 20.5523 18.5523 21 18 21H6C5.44772 21 5 20.5523 5 20V19C5 16.2386 7.23858 14 10 14ZM16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
                  stroke="#808080"
                  strokeWidth="2"
                />
              </svg>
            </span>
            <span className="absolute top-[68px] left-[68px] flex size-[22px] items-center justify-center rounded-full bg-ink font-inter text-[14px] leading-none font-bold text-white">
              +
            </span>
          </button>
        )}

        {photoError ? (
          <p
            role="alert"
            className="flex items-start gap-[6px] text-center font-inter text-[12px] leading-[15px] text-danger-strong"
          >
            <WarningIcon size={16} color="#9c2226" className="shrink-0" />
            {PHOTO_ERRORS[photoError]}
          </p>
        ) : null}

        <div className="flex w-[358px] max-w-full gap-3">
          <Field label="First Name" htmlFor="first">
            <TextField
              id="first"
              font="inter"
              autoComplete="given-name"
              placeholder="First name"
              value={first}
              onChange={(e) => setFirst(e.target.value)}
            />
          </Field>
          <Field label="Last Name" htmlFor="last">
            <TextField
              id="last"
              font="inter"
              autoComplete="family-name"
              placeholder="Last name"
              value={last}
              onChange={(e) => setLast(e.target.value)}
            />
          </Field>
        </div>

        <Field label="Username" htmlFor="username" className="w-[358px] max-w-full">
          <TextField
            id="username"
            font="inter"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Choose a username"
            value={username}
            error={usernameTaken}
            onChange={(e) => {
              setUsername(
                e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9._]/g, '')
                  .slice(0, 30),
              )
              setUsernameTaken(false)
            }}
          />
          {usernameTaken ? (
            <>
              <FieldError>This username is already taken.</FieldError>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-inter text-[12px] leading-[15px] text-[#73737a]">Try:</span>
                {suggestionsFor(username, first, last).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setUsername(s)
                      setUsernameTaken(false)
                    }}
                    className="rounded-full bg-[#f2f2f5] px-[10px] py-1 font-inter text-[12px] leading-[15px] text-ink-deep transition-colors outline-none hover:bg-[#e7e7ec] focus-visible:bg-[#e7e7ec]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          ) : null}
        </Field>

        <p className="text-center font-inter text-[12px] leading-[15px] text-subtle">
          creators.app/{username.trim() || 'username'}
        </p>

        <PrimaryButton type="submit" font="inter" tone={tone} disabled={!filled} className="!w-[358px] max-w-full">
          Continue
        </PrimaryButton>
      </form>

      {crop ? (
        crop.status === 'ready' ? (
          <CropPhotoModal
            status="ready"
            src={crop.src}
            onCancel={() => setCrop(null)}
            onSave={(url) => {
              setPhoto(url)
              setPhotoError(null)
              setCrop(null)
            }}
          />
        ) : (
          <CropPhotoModal
            status="failed"
            onCancel={() => setCrop(null)}
            onRetry={() => {
              setCrop(null)
              pickFile()
            }}
          />
        )
      ) : null}
    </AuthShell>
  )
}

function Field({
  label,
  htmlFor,
  children,
  className = 'flex-1 min-w-0',
}: {
  label: string
  htmlFor: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-[6px] ${className}`}>
      <label htmlFor={htmlFor} className="font-inter text-[13px] leading-4 font-medium text-muted">
        {label}
      </label>
      {children}
    </div>
  )
}
