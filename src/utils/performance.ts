export const debounce = <F extends (...args: unknown[]) => unknown>(
    func: F,
    waitFor: number
): ((...args: Parameters<F>) => void) => {
    let timeout: ReturnType<typeof setTimeout> | null = null;

    return (...args: Parameters<F>): void => {
        if (timeout !== null) {
            clearTimeout(timeout);
        }
        timeout = setTimeout(() => func(...args), waitFor);
    };
};

export const throttle = <F extends (...args: unknown[]) => unknown>(
    func: F,
    waitFor: number
): ((...args: Parameters<F>) => void) => {
    let timeout: ReturnType<typeof setTimeout> | null = null;
    let lastExec = 0;

    return (...args: Parameters<F>): void => {
        const now = Date.now();
        const timeSinceLastExec = now - lastExec;

        if (timeout !== null) {
            clearTimeout(timeout);
        }

        if (timeSinceLastExec >= waitFor) {
            func(...args);
            lastExec = now;
        } else {
            timeout = setTimeout(() => {
                func(...args);
                lastExec = Date.now();
            }, waitFor - timeSinceLastExec);
        }
    };
};
