import '../pages/styles/textboxes.css'

interface TextBoxProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function TextBox({ label, value, onChange }: TextBoxProps) {
  const id = label.toLowerCase().replace(/\s/g, '-');
  return (
    <div className='TextBox'>
      <label htmlFor={id}>{label}</label>
      <input 
        id={id}
        className="input" 
        type="text" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}