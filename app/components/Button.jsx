import * as motion from "motion/react-client"

export default function Button({ label, onClick, variant = "primary" }) {
  const colorMap = {
    primary: "blue",
    secondary: "gray",
    danger: "red",
  }

  return (
    <motion.div 
      whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} 
      onClick={onClick}
      className={`rounded p-3 border hover:bg-${colorMap[variant]}-500 cursor-pointer flex justify-center`}
    >
      {label}
    </motion.div>
  )
}