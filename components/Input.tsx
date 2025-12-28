interface InputProps {
  name: string;
  type: string;
  placeholder: string;
  value: string | number;
}

const Input = ({ name, type, placeholder, value }: InputProps) => {
  return (
    <div>
      <label htmlFor={name}>{name}</label>
      <input name={name} type={type} placeholder={placeholder} value={value} />
    </div>
  );
};

export default Input;
