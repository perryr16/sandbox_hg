import WhatshotIcon from '@mui/icons-material/Whatshot';

export function Header({title}) {
  return (
    <div className="bg-gradient-to-b from-red-900/95 from-95% to-red-950/95 px-6 py-5 w-full text-white flex items-center gap-3 shadow-lg shadow-black/20">
      <WhatshotIcon fontSize="large" />
      { title }
    </div>
  )
}