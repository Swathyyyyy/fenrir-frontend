function Button({ children, variant = 'neutral', className = '', ...props }) {
  return (
    <button
      className={`ui-btn ui-btn-${variant}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
