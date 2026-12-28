export function fromFrame(event, frame, origin) {
    return frame && event.source === frame && event.origin === origin ? event.data?.type : null;
}

export function previewLine(data, revision) {
    if (data.revision !== revision || typeof data.text !== 'string' || !['warn', 'log', 'error'].includes(data.stream)) return null;
    return { stream: data.stream, text: '[' + data.platform + '] ' + data.text.slice(0, 4000) };
}
