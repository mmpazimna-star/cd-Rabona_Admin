import rabonaLogo from '../assets/images/Logo Rabona_page-0001.jpg'

export function Brand({ className = '' }) {
  return <div className={`brand ${className}`}>
    <span className="brand-mark brand-logo"><img className="brand-logo-image" src={rabonaLogo} alt="" /></span>
    <span>RABONA<span className="brand-dot">.</span></span>
  </div>
}
