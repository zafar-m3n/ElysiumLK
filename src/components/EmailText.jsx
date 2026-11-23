// An email address that may only wrap at the "@", never mid-word.
export function EmailText({ email }) {
  const [user, domain] = email.split("@");
  return (
    <span className="break-normal [overflow-wrap:normal]">
      {user}
      <wbr />@{domain}
    </span>
  );
}
