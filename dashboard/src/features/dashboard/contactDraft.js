export function contactDraft(recipient, fields) {
  const subject = encodeURIComponent(fields.get('subject').trim());
  const body = encodeURIComponent([
    fields.get('message').trim(),
    '',
    `From: ${fields.get('name').trim()} <${fields.get('email').trim()}>`,
  ].join('\r\n'));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
