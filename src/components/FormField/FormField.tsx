type FormFieldProps = {
    label: string;
    className?: string;
    children: React.ReactNode;
}
function FormField({ label, className, children }: FormFieldProps) {
    return (
        <label className={`field ${className || ''}`}>
            <span>{label}</span>
            {children}
        </label>
    );
}
export default FormField;