type StatInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className: string;
};

function StatInput({ label, value, onChange, className }: StatInputProps) {
  return (
    <label className={className}>
      <span>{label}</span>
      <input
        type="number"
        min={0}
        max={100}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="0"
      />
    </label>
  );
}

export default StatInput;