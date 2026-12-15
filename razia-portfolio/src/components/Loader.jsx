export default function Loader({ hidden }) {
  return (
    <div className={`loader ${hidden ? 'done' : ''}`} aria-hidden="true">
      <div className="loader-mark"><span>RI</span><i /></div>
      <div className="loader-bar"><b /></div>
    </div>
  )
}
