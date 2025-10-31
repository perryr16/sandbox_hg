import * as motion from "motion/react-client"


export function Button({ label, onClick, icon = '', variant = "primary", disabled = false }) {
  const colorMap = {
    primary: "blue",
    secondary: "gray",
    danger: "red",
  }

  return (
    <motion.div
      whileHover={!disabled ? { scale: 1.1 } : {}}
      whileTap={!disabled ? { scale: 0.9 } : {}}
      onClick={disabled ? undefined : onClick}
      className={`${variant === 'primary' ? 'text-white' : 'text-gray' } rounded p-3 ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800 cursor-pointer'} flex justify-start items-center gap-2`}
    >
      {label}
      {icon && <img src={icon} alt="" className="w-[50px] h-[50px]" />}
    </motion.div>
  )
}
