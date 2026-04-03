import Image from 'next/image'

type ButtonProps = {
  type?: 'button' | 'submit'
  title: string
  icon?: string
  variant: 'btn_dark_green' | 'btn_green' | 'btn_white' | 'btn_white_text' | 'btn_dark_green_outline'
  full?: boolean
}

function Button({ type = 'button', title, icon, variant, full }: ButtonProps) {
  return (
    <button
      type={type}
      className={`flexCenter gap-3 rounded-full border transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 ${variant} ${full ? 'w-full' : ''}`}
    >
      {icon && <Image src={icon} alt={title} width={24} height={24} />}
      <span className="bold-16 whitespace-nowrap">{title}</span>
    </button>
  )
}

export default Button
