import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const safeText = this.escape(text);
    const underline = "=".repeat(safeText.length);
    return `${safeText}\n${underline}`;
  }

  renderParagraph(text: string): string {
    const safeText = this.escape(text);
    return safeText;
  }

  renderList(items: string[]): string {
    return items.map(item => `* ${this.escape(item)}`).join('\n');
  }
}
