type ButtonProps = {
  type = 'button' | 'submit';
  title: String;
  icon?: String;
  varient: 'btn_dark_green'
}

function Button({type, title, icon, varient}: ButtonProps) {
  return (
    <button type='button'>
       Login
    </button>
  )
}

export default Button