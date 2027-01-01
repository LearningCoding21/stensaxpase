function ResetButton({ onNollstall, disabled }) {
  return (
    <button
      className="reset-button"
      type="button"
      onClick={onNollstall}
      disabled={disabled}
    >
      Börja om / Nollställ
    </button>
  );
}

export default ResetButton;
