/** Convierte *texto* en cursiva serif. Escapa el resto. */
export function rich(s: string): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\*(.+?)\*/g, '<em class="it">$1</em>');
}
