

export function sortJsonKeys(jsonData: any): any {
    if (typeof jsonData !== "object" || jsonData === null) {
        return jsonData; // Return as is if it's not an object or array
    }
    if (Array.isArray(jsonData)) {
        return jsonData.map(sortJsonKeys); // Recursively sort arrays
    }
    return Object.keys(jsonData)
        .sort() // Sort the keys alphabetically
        .reduce((sortedObj: Record<string, any>, key: string) => {
            sortedObj[key] = sortJsonKeys(jsonData[key]); // Recursively sort each key's value
            return sortedObj;
        }, {});
}

export function isValidJsonWithLine(jsonString: string): {
    isValid: boolean;
    message: string;
} {
    try {
        JSON.parse(jsonString);
        return { isValid: true, message: "Valid JSON." };
    } catch (error: any) {
        return { isValid: false, message: error.message };
    }
}

export function parseHeaders(rawHeaders: string): Record<string, string> {
    const headers: Record<string, string> = {};

    rawHeaders.split('\n').forEach((line) => {
        const [key, ...valueParts] = line.split(':');
        if (key && valueParts.length > 0) {
            headers[key.trim()] = valueParts.join(':').trim();
        }
    });

    return headers;
}

export function sortByLines(input: string, sortAsc: boolean) {

    const lines = input.split('\n').filter(line => line.trim() !== '');
    const sortedLines = [...lines].sort((a, b) => {
        if (sortAsc) {
            return a.toLowerCase().localeCompare(b.toLowerCase()); //sort ascending
        } else {
            return b.toLowerCase().localeCompare(a.toLowerCase()); //sort desc
        }
    })

    //join the sorted lines back
    return sortedLines.join('\n');

}
