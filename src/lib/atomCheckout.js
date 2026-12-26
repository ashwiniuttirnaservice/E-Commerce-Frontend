let loadedScriptUrl = null;

/** Loads ATOM's hosted checkout widget script once per page. */
export function loadAtomScript(scriptUrl) {
    return new Promise((resolve, reject) => {
        if (loadedScriptUrl === scriptUrl && window.AtomPaynetz) {
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = `${scriptUrl}?v=${Date.now()}`;
        script.onload = () => {
            loadedScriptUrl = scriptUrl;
            resolve();
        };
        script.onerror = () =>
            reject(
                new Error(
                    'Could not load the payment widget. Please try again.',
                ),
            );
        document.head.appendChild(script);
    });
}

/** Opens ATOM's hosted checkout widget with the token the backend generated. */
export async function openAtomCheckout({
    token,
    merchId,
    custEmail,
    custMobile,
    returnUrl,
    checkoutScriptUrl,
    mode,
}) {
    await loadAtomScript(checkoutScriptUrl);
    // eslint-disable-next-line no-undef
    new AtomPaynetz(
        {
            atomTokenId: token,
            merchId,
            custEmail,
            custMobile,
            returnUrl,
        },
        mode,
    );
}
