type ButtonProps = {
  type = 'button' | 'submit';
  title: String;
  icon?: String;
  varient
}

function Button({type, title, icon, varient}: ButtonProps) {
  return (
    <button type='button'>
       Login
    </button>
  )
}

export default Button