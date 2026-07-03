export function FieldError({ message }: { message?: string | string[] }) {
  if (!message) return null
  const text = Array.isArray(message) ? message[0] : message
  return (
    <p role="alert" className="mt-1.5 text-sm text-brand-red">
      {text}
    </p>
  )
}
