export function AIUsage({ helped, limits }: { helped: string; limits: string }) {
  return <div className="grid gap-5"><article className="case-ai"><span className="case-label">DÓNDE AYUDÓ</span><p>{helped}</p></article><article className="case-ai"><span className="case-label case-label-muted">DÓNDE FALLÓ / LÍMITES</span><p>{limits}</p></article></div>
}