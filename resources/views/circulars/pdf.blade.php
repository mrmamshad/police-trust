<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Police Trust Circular</title>
  <style>
    @page { margin: 28mm 18mm 22mm 18mm; }
    body { font-family: DejaVu Sans, sans-serif; color: #111827; font-size: 12pt; }
    .header { margin-bottom: 18px; }
    /* Use table layout for best Dompdf compatibility */
    .brand { width: 100%; border-collapse: collapse; }
    .brand td { vertical-align: middle; }
    .brand .logo-cell { width: 64px; }
    .brand img { height: 56px; }
    .brand .name { font-weight: 800; font-size: 16pt; letter-spacing: .5px; }
    .brand .meta { font-size: 10pt; color: #374151; }

    .title-row { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-bottom: 12px; }
    .title { font-weight: 800; font-size: 14pt; }
    .date { font-size: 10pt; color: #374151; }

    .chip { display: inline-block; border: 1px solid #fecaca; color: #7f1d1d; background: #fef2f2; padding: 2px 8px; border-radius: 9999px; font-size: 9pt; font-weight: 700; }

    .content { line-height: 1.7; margin-top: 10px; white-space: pre-wrap; }

    .table { width: 100%; border-collapse: collapse; margin-top: 10px; }
    .table th, .table td { border: 1px solid #e5e7eb; padding: 8px 10px; font-size: 10pt; }
    .table th { background: #f3f4f6; font-weight: 700; }

    .footer { position: fixed; bottom: 10mm; left: 18mm; right: 18mm; font-size: 9pt; color: #6b7280; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="header">
    <table class="brand">
      <tr>
        <td class="logo-cell">
          @if(!empty($logoData))
            <img src="{{ $logoData }}" alt="Logo" />
          @endif
        </td>
        <td>
          <div class="name">{{ $companyName ?? 'Police Trust' }}</div>
          <div class="meta">{{ $companySub ?? 'Construction & Development Ltd.' }}</div>
        </td>
      </tr>
    </table>
  </div>

  <div class="title-row">
    <div class="title">POLICE TRUST CIRCULAR</div>
    <div class="date">{{ optional($notice->created_at)->format('M d, Y') }}</div>
  </div>

  @if(!empty($notice->type))
    <div class="chip" style="margin-bottom: 8px;">{{ strtoupper($notice->type) }}</div>
  @endif

  @if(!empty($notice->title))
    <div style="font-weight:700; font-size:12pt; margin-bottom:6px;">{{ $notice->title }}</div>
  @endif

  <div class="content">{{ $notice->message }}</div>

  <div class="footer">
    <div>Generated from the Police Trust website</div>
    <div>Page {PAGE_NUM} of {PAGE_COUNT}</div>
  </div>
</body>
</html>
