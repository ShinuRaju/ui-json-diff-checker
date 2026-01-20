
import React, { useState } from "react";
import { parseHeaders } from "../Utility";
import { textAreaStyles } from "../Styles";

const ParseHeaders = () => {
    // State management
    const [url, setUrl] = useState("");
    const [method, setMethod] = useState("GET");
    const [requestHeaders, setRequestHeaders] = useState("");
    const [responseHeaders, setResponseHeaders] = useState("");
    const [generatedScript, setGeneratedScript] = useState("");
    const [fetchResponse, setFetchResponse] = useState("");
    const [isExecuting, setIsExecuting] = useState(false);

    // Generate fetch JavaScript code
    const generateFetchScript = (): void => {
        if (!url.trim()) {
            alert("Please enter a URL");
            return;
        }

        const parsedHeaders = parseHeaders(requestHeaders);

        let script = `// Generated Fetch Request\n`;
        script += `fetch('${url}', {\n`;
        script += `  method: '${method}',\n`;

        if (Object.keys(parsedHeaders).length > 0) {
            script += `  headers: ${JSON.stringify(parsedHeaders, null, 4)},\n`;
        }

        script += `})\n`;
        script += `  .then(response => {\n`;
        script += `    console.log('Response Status:', response.status);\n`;
        script += `    console.log('Response Headers:', [...response.headers.entries()]);\n`;
        script += `    return response.text();\n`;
        script += `  })\n`;
        script += `  .then(data => {\n`;
        script += `    console.log('Response Data:', data);\n`;
        script += `    return data;\n`;
        script += `  })\n`;
        script += `  .catch(error => {\n`;
        script += `    console.error('Error:', error);\n`;
        script += `  });`;

        setGeneratedScript(script);
    };

    // Copy script to clipboard
    const copyScriptToClipboard = async (): Promise<void> => {
        if (!generatedScript) {
            alert("Please generate the script first");
            return;
        }

        try {
            await navigator.clipboard.writeText(generatedScript);
            alert("Script copied to clipboard!");
        } catch (err) {
            alert("Failed to copy script");
            console.error(err);
        }
    };

    // Execute fetch request
    const executeFetchRequest = async (): Promise<void> => {
        if (!url.trim()) {
            alert("Please enter a URL");
            return;
        }

        setIsExecuting(true);
        setFetchResponse("Executing request...");

        try {
            const parsedHeaders = parseHeaders(requestHeaders);

            const response = await fetch(url, {
                method: method,
                headers: parsedHeaders,
            });

            // Capture response headers
            const responseHeadersArray: string[] = [];
            response.headers.forEach((value, key) => {
                responseHeadersArray.push(`${key}: ${value}`);
            });
            setResponseHeaders(responseHeadersArray.join('\n'));

            // Get response data
            const responseData = await response.text();

            const result = {
                status: response.status,
                statusText: response.statusText,
                headers: Object.fromEntries(response.headers.entries()),
                data: responseData
            };

            setFetchResponse(JSON.stringify(result, null, 2));
        } catch (error: any) {
            setFetchResponse(`Error: ${error.message}`);
        } finally {
            setIsExecuting(false);
        }
    };

    return (
        <div style={{ padding: '10px' }}>
            {/* Input Fields Section */}
            <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'grid', gap: '15px', marginBottom: '15px' }}>
                    {/* URL Field */}
                    <div>
                        <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
                            URL:
                        </label>
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://api.example.com/endpoint"
                            style={{
                                width: '100%',
                                padding: '8px',
                                fontSize: '14px',
                                border: '1px solid #ccc',
                                borderRadius: '4px'
                            }}
                        />
                    </div>

                    {/* Method Field */}
                    <div>
                        <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
                            Method:
                        </label>
                        <select
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '8px',
                                fontSize: '14px',
                                border: '1px solid #ccc',
                                borderRadius: '4px'
                            }}
                        >
                            <option value="GET">GET</option>
                            <option value="POST">POST</option>
                            <option value="PUT">PUT</option>
                            <option value="DELETE">DELETE</option>
                            <option value="PATCH">PATCH</option>
                            <option value="HEAD">HEAD</option>
                            <option value="OPTIONS">OPTIONS</option>
                        </select>
                    </div>

                    {/* Request Headers */}
                    <div>
                        <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
                            Request Headers (Raw):
                        </label>
                        <textarea
                            value={requestHeaders}
                            onChange={(e) => setRequestHeaders(e.target.value)}
                            placeholder="Content-Type: application/json&#10;Authorization: Bearer token123&#10;Accept: application/json"
                            style={{
                                width: '100%',
                                minHeight: '100px',
                                padding: '8px',
                                fontSize: '14px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                fontFamily: 'monospace'
                            }}
                        />
                    </div>

                    {/* Response Headers */}
                    <div>
                        <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
                            Response Headers:
                        </label>
                        <textarea
                            value={responseHeaders}
                            onChange={(e) => setResponseHeaders(e.target.value)}
                            placeholder="Response headers will appear here after fetch execution"
                            style={{
                                width: '100%',
                                minHeight: '100px',
                                padding: '8px',
                                fontSize: '14px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                fontFamily: 'monospace',
                                background: '#f9f9f9'
                            }}
                            readOnly
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                    <button
                        className="button button-primary"
                        onClick={generateFetchScript}
                    >
                        Generate Fetch Script
                    </button>
                    <button
                        className="button button-primary"
                        onClick={copyScriptToClipboard}
                        disabled={!generatedScript}
                    >
                        📑 Copy Script
                    </button>
                    <button
                        className="button button-primary"
                        onClick={executeFetchRequest}
                        disabled={isExecuting}
                        style={{ backgroundColor: '#28a745' }}
                    >
                        {isExecuting ? 'Executing...' : '▶ Execute Fetch'}
                    </button>
                </div>
            </div>

            {/* Generated Script and Response Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {/* Generated Script */}
                <div>
                    <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
                        Generated Fetch Script:
                    </label>
                    <textarea
                        value={generatedScript}
                        readOnly
                        placeholder="Generated fetch script will appear here..."
                        style={{
                            ...textAreaStyles,
                            width: '100%',
                            minHeight: '400px',
                            background: '#f8f8f8',
                            fontFamily: 'monospace',
                            fontSize: '13px'
                        }}
                    />
                </div>

                {/* Fetch Response */}
                <div>
                    <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
                        Fetch Response:
                    </label>
                    <textarea
                        value={fetchResponse}
                        readOnly
                        placeholder="Response will appear here after execution..."
                        style={{
                            ...textAreaStyles,
                            width: '100%',
                            minHeight: '400px',
                            background: '#f8f8f8',
                            fontFamily: 'monospace',
                            fontSize: '13px'
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ParseHeaders;