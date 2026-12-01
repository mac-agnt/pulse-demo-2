import "../../../styles/brief.css";
import * as M from "./model";
import { Status } from "./parts";

/* Home's right-rail door into the brief: the headline, what is waiting, Read and Listen. */
export default function BriefWidget({ v }: { v: any }) {
  const b = v.brief;
  const D = M.DATA;
  const open: number = b.openCount;
  return (
    <div className="bf-widget">
      <div className="bf-widget-head">
        <span className="bf-widget-title">Morning brief</span>
        <Status status={D.status} />
        {v.widgetEdit && (
          <button className="ixd" onClick={v.removeBrief} title="Remove widget" style={{ width: "24px", height: "24px", flex: "none", border: "1px solid var(--border)", borderRadius: "8px", background: "var(--surface-2)", color: "var(--dim)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "color .2s var(--ease),border-color .2s var(--ease)" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12 M18 6 6 18" />
            </svg>
          </button>
        )}
      </div>
      <p className="bf-widget-line">{M.fill(D.headline, v.greetingName || "")}</p>
      <div className="bf-widget-foot">
        <button type="button" className="bf-btn bf-btn-p" onClick={b.show}>
          Read brief
        </button>
        <button type="button" className="bf-btn" onClick={b.listen}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8a1 1 0 0 0 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2Z" />
          </svg>
          Listen
        </button>
        <span className="bf-widget-count">{open ? open + " NEED YOU" : "ALL CLEAR"}</span>
      </div>
    </div>
  );
}
