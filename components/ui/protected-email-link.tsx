"use client";

export function ProtectedEmailLink({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const [user, domain] = email.split("@");
  if (!user || !domain) {
    return <span className={className}>{email}</span>;
  }

  return (
    <button
      type="button"
      onClick={() => {
        window.location.href = `mailto:${user}@${domain}`;
      }}
      aria-label={`E-posta: ${user} at ${domain}`}
      className={className}
    >
      <span>{user}</span>
      <span aria-hidden="true" className="select-all">
        {"\u0040"}
      </span>
      {/* Prevent Cloudflare Email Address Obfuscation from mutating SSR DOM and breaking React hydration */}
      <b></b>
      <span>{domain}</span>
    </button>
  );
}
