import {
  Building2,
  BriefcaseBusiness,
  FlaskConical,
  Headset,
  Handshake,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

const contacts = [
  {
    key: "directory.general",
    email: "contact@denarixxai.com",
    Icon: Building2,
  },
  {
    key: "directory.executive",
    email: "dennis@denarixxai.com",
    Icon: BriefcaseBusiness,
  },
  {
    key: "directory.research",
    email: "research@denarixxai.com",
    Icon: FlaskConical,
  },
  {
    key: "directory.support",
    email: "support@denarixxai.com",
    Icon: Headset,
  },
  {
    key: "directory.partnerships",
    email: "partnerships@denarixxai.com",
    Icon: Handshake,
  },
] as const;

export function CompanyEmailDirectory({ heading: Heading = "h3" }: { heading?: "h2" | "h3" } = {}) {
  const { t } = useLanguage();

  return (
    <div
      id="company-email-directory"
      className="min-w-0 w-full space-y-3"
    >
      <Heading className="text-sm font-semibold text-primary">
        {t("directory.title")}
      </Heading>
      <ul className="space-y-2">
        {contacts.map(({ key, email, Icon }) => (
          <li key={key}>
            <a
              href={`mailto:${email}`}
              className="group flex items-center gap-3 rounded-xl border border-primary/15 bg-card/70 p-3 transition-colors hover:border-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-white">
                  {t(key)}
                </span>
                <span
                  dir="ltr"
                  className="block text-start text-xs text-primary [overflow-wrap:anywhere] sm:text-sm"
                >
                  {email.split("@")[0]}@<wbr />{email.split("@")[1]}
                </span>
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="shrink-0 text-primary"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FooterCompanyContacts() {
  const { t } = useLanguage();

  return (
    <div className="mb-7 border-b border-border/30 pb-7">
      <h4 className="mb-4 text-sm font-semibold text-primary">
        {t("directory.title")}
      </h4>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map(({ key, email }) => (
          <li key={key} className="min-w-0">
            <p className="mb-1 text-xs font-medium text-white">
              {t(key)}
            </p>
            <a
              href={`mailto:${email}`}
              dir="ltr"
              className="inline-block max-w-full text-xs text-primary [overflow-wrap:anywhere] hover:underline"
            >
              {email.split("@")[0]}@<wbr />{email.split("@")[1]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
