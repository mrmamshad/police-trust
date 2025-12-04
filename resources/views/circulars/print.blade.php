<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Police Trust Circular</title>
  <style>
    body { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; margin: 0; padding: 0; background: #f8fafc; color: #0f172a; }
    .page { max-width: 840px; margin: 24px auto; background: white; border: 1px solid #e5e7eb; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,.06); }
    .header { padding: 20px 24px; border-bottom: 1px solid #e5e7eb; display: flex; align-items: center; justify-content: space-between; }
    .brand { font-weight: 800; letter-spacing: .04em; color: #0f172a; }
    .chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 9999px; font-size: 12px; font-weight: 700; border: 1px solid; }
    .chip.info { background: #eff6ff; color: #1e3a8a; border-color: #bfdbfe; }
    .chip.warning { background: #fffbeb; color: #92400e; border-color: #fcd34d; }
    .chip.urgent { background: #fef2f2; color: #7f1d1d; border-color: #fca5a5; }
    .content { padding: 24px; font-size: 16px; line-height: 1.7; }
    .footer { padding: 16px 24px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #475569; display: flex; justify-content: space-between; }
    .meta { font-size: 13px; color: #334155; }
    .actions { text-align: right; }
    .btn { display: inline-block; padding: 8px 14px; border-radius: 8px; border: 1px solid #e2e8f0; background: #0ea5e9; color: white; font-weight: 700; text-decoration: none; }
    @media print {
      body { background: white; }
      .page { box-shadow: none; border: none; }
      .btn { display: none; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div class="brand">POLICE TRUST CIRCULAR</div>
      <div class="meta">{{ optional($notice->created_at)->format('M d, Y') }}</div>
    </div>
    <div class="content">
      <div class="chip {{ $notice->type ?? 'urgent' }}" style="margin-bottom: 12px;">{{ strtoupper($notice->type ?? 'notice') }}</div>
      <div>{{ $notice->message }}</div>
    </div>
    <div class="footer">
      <div>Generated from the Police Trust website</div>
      <div class="actions">
        <a class="btn" href="#" onclick="window.print(); return false;">Print</a>
      </div>
    </div>
  </div>
</body>
</html>
