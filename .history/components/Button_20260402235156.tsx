type ButtonProps = {
  type = 'button' | 'submit';
  title: String;
  icon?: String
}

function Button({type, title, icon, varient}: ButtonProps) {
  return (
    <button type='button'>
       Login
    </button>
  )
}

export default Button