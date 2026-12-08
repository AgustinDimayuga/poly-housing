type ListingSummaryProps = {
  rent: string;
  availability: string;
  contactName?: string;
  role?: string;
  business?: string;
  email?: string;
  phone?: string;
};

export default function ListingSummary({
  rent,
  availability,
  contactName,
  role,
  business,
  email,
  phone
}: ListingSummaryProps) {
  const contactRole = [role, business]
    .filter(Boolean)
    .join(" · ");
  return (
    <div className="surface flex w-full flex-col gap-5 p-6">
      <div className="flex flex-col gap-1">
        <p className="text-3xl font-medium tracking-tight">
          {rent}{" "}
          <span className="text-base font-normal text-muted">
            / month
          </span>
        </p>
        <p className="text-sm text-muted">{availability}</p>
      </div>
      {(contactName || contactRole || email || phone) && (
        <section className="space-y-2 rounded-[1.25rem] bg-paper p-4 text-sm">
          <h2 className="font-medium">
            {contactName || "Listing contact"}
          </h2>
          {contactRole && (
            <p className="text-xs text-muted">{contactRole}</p>
          )}
          {email && <p className="wrap-anywhere">{email}</p>}
          {phone && <p>{phone}</p>}
        </section>
      )}
    </div>
  );
}
