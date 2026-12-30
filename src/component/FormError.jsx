// The error for a whole form, such as a rejected login.
function FormError({ error }) {
  return (
    error && (
      <p role="alert" className="text-sm text-destructive">
        {error.message}
      </p>
    )
  );
}

export default FormError;
