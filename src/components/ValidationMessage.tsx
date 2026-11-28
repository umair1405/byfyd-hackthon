interface ValidationMessageProps {
  id: string;
  message: string;
}

export function ValidationMessage({ id, message }: ValidationMessageProps) {
  return (
    <p
      id={id}
      role="alert"
      aria-live="polite"
      className="text-sm text-red-600 mt-1 flex items-start gap-1"
    >
      <span aria-hidden="true" className="mt-0.5">⚠</span>
      <span>{message}</span>
    </p>
  );
}

