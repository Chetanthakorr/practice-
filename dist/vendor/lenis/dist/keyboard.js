const LINE = 40;
const PAGE = 0.875;
const PRESSABLE_INPUTS = new Set([
    'button',
    'checkbox',
    'image',
    'reset',
    'submit'
]);
export function usesKey(element, key) {
    if (!(element instanceof HTMLElement)) return false;
    const isPressable = element.matches('button, summary') || element instanceof HTMLInputElement && PRESSABLE_INPUTS.has(element.type);
    if (isPressable) return key === ' ';
    return element.isContentEditable || element.matches('input, textarea, select, video, audio, embed, object') || element.localName.includes('-') && !element.shadowRoot;
}
export function getKeyDelta({ key, shiftKey }, viewport, scroll, limit) {
    if (shiftKey && key !== ' ') return;
    const page = viewport * PAGE;
    if (key === 'ArrowUp') return {
        deltaX: 0,
        deltaY: -LINE
    };
    if (key === 'ArrowDown') return {
        deltaX: 0,
        deltaY: LINE
    };
    if (key === 'ArrowLeft') return {
        deltaX: -LINE,
        deltaY: 0
    };
    if (key === 'ArrowRight') return {
        deltaX: LINE,
        deltaY: 0
    };
    if (key === 'PageUp') return {
        deltaX: 0,
        deltaY: -page
    };
    if (key === 'PageDown') return {
        deltaX: 0,
        deltaY: page
    };
    if (key === ' ') return {
        deltaX: 0,
        deltaY: shiftKey ? -page : page
    };
    if (key === 'Home') return {
        deltaX: 0,
        deltaY: -scroll
    };
    if (key === 'End') return {
        deltaX: 0,
        deltaY: limit - scroll
    };
}
