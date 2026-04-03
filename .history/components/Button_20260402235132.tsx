type ButtonProps = {
  type = 'button' | 'submit';
  
}

function Button({type, title, icon, varient}: ButtonProps) {
  return (
    <button type='button'>
       Login
    </button>
  )
}

export default Button