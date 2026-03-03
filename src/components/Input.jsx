function Input({
  id,
  name,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  autoComplete,
  minLength,
}) {
  return (
    <label className="input-field" htmlFor={id}>
      <span className="input-label">{label}</span>
      <input
        id={id}
        name={name}
        className="text-input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        minLength={minLength}
        required
      />
    </label>
  )
}

export default Input
