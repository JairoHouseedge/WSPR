export class Helpers {
    static async waitForTimeout(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    static generateTimestamp(): string {
        return new Date().toISOString().replace(/[:.]/g, '-');
    }

    static async takeScreenshot(page: any, name: string): Promise<void> {
        await page.screenshot({
            path: `screenshots/${name}_${this.generateTimestamp()}.png`,
            fullPage: true
        });
    }
}