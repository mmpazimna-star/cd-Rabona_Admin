export function Badge({ children }) {
  const kind = String(children).toLowerCase().replaceAll(' ', '-')
  return <span className={`badge badge-${kind}`}>{children}</span>
}
