
const inputClassName = 'w-full rounded border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-logo-orange focus:ring-1 focus:ring-logo-orange';

function Input({name,type,autoComplete, placeholder, className, label}) {
  return (
    <label className="flex flex-col gap-2 text-sm text-neutral-300 align-middle">
      {label}
      <input className={className ? className : inputClassName} type={type} name={name} autoComplete={autoComplete} placeholder={placeholder} required />
    </label>
  );
}

export default Input;
