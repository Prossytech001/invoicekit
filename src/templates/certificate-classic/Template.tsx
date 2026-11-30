import { fmtDate } from "@/lib/invoice-utils";
import type { TemplateProps } from "../types";

const SERIF = "Georgia, 'Times New Roman', serif";
const BLACKLETTER = "'Old English Text MT', 'UnifrakturMaguntia', Georgia, serif";

function Val({ v, ph }: { v?: string; ph: string }) {
  return v && v.trim() ? <>{v}</> : <span className="text-gray-300">{ph}</span>;
}

// Fillable-style line: shows the value when present, otherwise a blank underline.
function Line({ v, width, center = true }: { v?: string; width: number | string; center?: boolean }) {
  return (
    <div
      className={`border-b border-gray-700 pb-0.5 ${center ? "text-center" : "text-left"}`}
      style={{ width, minHeight: 22 }}
    >
      {v && v.trim() ? v : "\u00A0"}
    </div>
  );
}

function OrnateBorder({ accent }: { accent: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-[14px]"
      style={{
        border: `3px double ${accent}`,
        boxShadow: `inset 0 0 0 10px #fff, inset 0 0 0 11px ${accent}55`,
      }}
    >
      {[
        { top: -2, left: -2, rot: 0 },
        { top: -2, right: -2, rot: 90 },
        { bottom: -2, right: -2, rot: 180 },
        { bottom: -2, left: -2, rot: 270 },
      ].map((c, i) => (
        <svg
          key={i}
          width="34"
          height="34"
          viewBox="0 0 34 34"
          className="absolute"
          style={{ ...c, transform: `rotate(${c.rot}deg)` }}
        >
          <path d="M2 2 H20 M2 2 V20" stroke={accent} strokeWidth="3" fill="none" />
          <circle cx="2" cy="2" r="4.5" fill={accent} />
        </svg>
      ))}
    </div>
  );
}

function GoldSeal({ accent }: { accent: string }) {
  const points = Array.from({ length: 32 }, (_, i) => {
    const a = (i / 32) * Math.PI * 2;
    const r = i % 2 === 0 ? 48 : 42;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg width="104" height="104" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="goldSealGrad" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f7e9ad" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#6b5313" />
        </radialGradient>
      </defs>
      <polygon points={points} fill="url(#goldSealGrad)" stroke="#6b5313" strokeWidth="0.6" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#fff8e1" strokeWidth="1.2" opacity="0.85" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#fff8e1" strokeWidth="0.6" opacity="0.6" />
      <text x="50" y="40" textAnchor="middle" fontSize="6.5" fill="#3d2f06" fontFamily={SERIF} fontWeight="700">
        PROXAFRICA
      </text>
      <text x="50" y="52" textAnchor="middle" fontSize="11" fill="#3d2f06" fontFamily={SERIF}>
        ★
      </text>
      <text x="50" y="62" textAnchor="middle" fontSize="5.5" fill="#3d2f06" fontFamily={SERIF} fontWeight="700">
        SCHOLARSHIP
      </text>
      <text x="50" y="69" textAnchor="middle" fontSize="5" fill="#3d2f06" fontFamily={SERIF}>
        LICENSE
      </text>
    </svg>
  );
}

export default function CertificateClassicTemplate({ data, accent }: TemplateProps) {
  const { business, customer, invoice, extras } = data;

  const programName = business.name?.trim() || "ProxAfrica";
  const programUpper = programName.toUpperCase();
  const title = String(extras.certTitle ?? "").trim() || `${programUpper} SCHOLARSHIP LICENSE`;
  const subtitle = String(extras.subtitle ?? "").trim() || "AWARDED UNDER THE TWIN SCHOLARSHIP PROGRAM";
  const board = String(extras.board ?? "").trim() || `The ${programName} Scholarship Board,`;
  const country = String(extras.location ?? "").trim() || "Nigeria";

  // Twin scholarship: two recipients
  const recipientOne = customer.name;
  const recipientTwo = String(extras.recipientTwo ?? "");

  const issueDate = fmtDate(invoice.issueDate);

  const signerName = String(extras.signerName ?? "").trim() || "Prosper Onyebuchi";
  const signerTitle = String(extras.signerTitle ?? "").trim() || `Founder & CEO, ${programName}`;
  const sigImage = typeof extras.signatureImage === "string" ? extras.signatureImage : "";

  const directorName = String(extras.directorName ?? "").trim();
  const directorImage = typeof extras.directorSignature === "string" ? extras.directorSignature : "";
  const approvalDay = String(extras.approvalDay ?? "").trim();
  const approvalMonth = String(extras.approvalMonth ?? "").trim();
  const approvalYear = String(extras.approvalYear ?? "").trim();
  const authorizer = String(extras.authorizer ?? "").trim();

  return (
    <div
      className="relative overflow-hidden text-gray-900"
      style={{ width: 794, height: 1123, fontFamily: SERIF, background: "#fffdf7" }}
    >
      <OrnateBorder accent={accent} />

      <div
        className="relative flex flex-col px-[84px] pb-[64px] pt-[62px]"
        style={{ height: 1123, boxSizing: "border-box" }}
      >
        {/* Reference + program header */}
        <div className="flex items-start justify-between text-[10.5px] uppercase tracking-[0.18em] text-gray-500">
          <div>{invoice.number ? `Ref. ${invoice.number}` : <span className="text-gray-300">Ref. PXA-000</span>}</div>
          <div className="text-right">{programUpper} SCHOLARSHIP PROGRAM</div>
        </div>

        {/* Logo + Title */}
        <div className="mt-6 flex flex-col items-center text-center">
          {business.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={business.logo} alt="Logo" style={{ maxHeight: 50, maxWidth: 150, objectFit: "contain" }} className="mb-3" />
          )}
          <div style={{ fontFamily: BLACKLETTER, color: accent }} className="text-[34px] leading-tight">
            {title}
          </div>
          <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-600">{subtitle}</div>
          <div className="mt-3 text-[16px]" style={{ color: accent }}>
            ♦
          </div>
        </div>

        {/* Issuing board */}
        <div className="mt-5 text-right text-[13px] italic leading-6 text-gray-700">
          <div>{board}</div>
          <div>{country}</div>
        </div>

        {/* Salutation */}
        <div className="mt-6 max-w-[560px] text-[13px] leading-6 text-gray-800">
          To any Person, Institution, or Authority concerned with scholarship recognition:
        </div>

        {/* Grant body */}
        <div className="mt-4 pl-6 text-[13px] leading-6 text-gray-800">
          We, the undersigned representatives of {programName}, under the authority of the {programName} Scholarship
          Program, have hereby awarded and do hereby grant and authorize
        </div>

        {/* Twin recipients */}
        <div className="mt-6 flex flex-col items-center gap-3" style={{ fontFamily: "'Brush Script MT', cursive", fontSize: 26 }}>
          <Line v={recipientOne} width={380} />
          <Line v={recipientTwo} width={380} />
        </div>

        <div className="mt-6 pl-6 text-[13px] leading-6 text-gray-800">
          to be jointly enrolled under the {programName} Twin Scholarship Program, for the purpose of learning, skill
          development, academic advancement, and professional growth in technology.
        </div>

        {/* Witness clause */}
        <div className="mt-6 text-center text-[13px] italic leading-6 text-gray-700">
          In Witness Whereof, I have hereunto subscribed
          <br />
          my name and authorized this scholarship award.
        </div>

        {/* Place + date */}
        <div className="mt-5 flex flex-col items-center text-[13px] text-gray-800">
          <div>
            at {programName}, {country} on
          </div>
          <div className="mt-3">
            <Line v={issueDate} width={260} />
          </div>
          <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gray-500">Date of Issuance</div>
        </div>

        {/* Founder signature */}
        <div className="mt-5 flex flex-col items-center">
          <div className="flex h-[42px] w-[250px] items-end justify-center">
            {sigImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sigImage} alt="Signature" style={{ maxHeight: 42, maxWidth: 240, objectFit: "contain", mixBlendMode: "multiply" }} />
            ) : null}
          </div>
          <div className="w-[250px] border-t border-gray-700 pt-1 text-center">
            <div className="text-[13px] font-semibold">{signerName}</div>
            <div className="text-[11.5px] text-gray-600">{signerTitle}</div>
          </div>
        </div>

        {/* Seal + director approval */}
        <div className="mt-auto flex items-end gap-6">
          <div className="shrink-0">
            <GoldSeal accent={accent} />
          </div>
          <div className="flex-1 text-[12px] leading-6 text-gray-800">
            <div>The above scholarship award was approved by the Scholarship Program Director on this</div>
            <div className="mt-1 flex items-end gap-2">
              <Line v={approvalDay} width={50} />
              <span>day of</span>
              <Line v={approvalMonth} width={110} />
              <span>20</span>
              <Line v={approvalYear.replace(/^20/, "")} width={34} />
            </div>
            <div className="mt-4 flex h-[34px] items-end">
              {directorImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={directorImage} alt="Director signature" style={{ maxHeight: 34, maxWidth: 220, objectFit: "contain", mixBlendMode: "multiply" }} />
              ) : null}
            </div>
            <div className="w-[260px] border-t border-gray-700 pt-1 text-[11.5px]">
              {directorName ? <span className="font-semibold">{directorName}, </span> : null}
              Scholarship Program Director
            </div>
          </div>
        </div>

        {/* Authorizer */}
        <div className="mt-5 flex items-end gap-3 text-[12px] text-gray-800">
          <span className="font-semibold">Authorizer</span>
          <Line v={authorizer} width={300} center={false} />
        </div>
      </div>
    </div>
  );
}