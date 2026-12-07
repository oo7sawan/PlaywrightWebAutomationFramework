import fs from 'fs';


export class jsonHelper {
    static readJson(filepath: string): Record<string, string>[] {
        return JSON.parse(fs.readFileSync(filepath, 'utf-8')) as Record<string, string>[];
    }

}