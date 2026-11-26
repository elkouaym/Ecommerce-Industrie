import { useEffect, useState } from "react";

const KEY = "cookie-consent";

// Lit le choix de l'utilisateur. Tout script de mesure d'audience ou de
// publicité ajouté plus tard doit vérifier hasConsent() avant de se charger.
export function hasConsent() {
    try {
        return localStorage.getItem(KEY) === "accepted";
    } catch {
        return false;
    }
}

export function openCookieSettings() {
    window.dispatchEvent(new Event("open-cookie-settings"));
}

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        try {
            if (!localStorage.getItem(KEY)) setVisible(true);
        } catch {
            setVisible(true);
        }
        const open = () => setVisible(true);
        window.addEventListener("open-cookie-settings", open);
        return () => window.removeEventListener("open-cookie-settings", open);
    }, []);

    const choose = (value) => {
        try {
            localStorage.setItem(KEY, value);
        } catch {}
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div
            role="dialog"
            aria-live="polite"
            aria-label="Préférences cookies"
            className="fixed bottom-0 inset-x-0 z-[9999] bg-white border-t border-gray-300 shadow-lg p-4"
        >
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center gap-4">
                <p className="text-sm text-gray-900 flex-1">
                    Nous utilisons uniquement des cookies nécessaires au fonctionnement du site
                    (session, sécurité). Aucun cookie publicitaire ou de mesure d'audience n'est
                    déposé sans votre accord.{" "}
                    <a href="/legal/cookies" className="underline text-blue-800">En savoir plus</a>
                </p>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => choose("rejected")}
                        className="px-4 py-2 rounded border border-gray-800 text-gray-900 font-medium"
                    >
                        Refuser
                    </button>
                    <button
                        type="button"
                        onClick={() => choose("accepted")}
                        className="px-4 py-2 rounded border border-gray-800 bg-gray-900 text-white font-medium"
                    >
                        Accepter
                    </button>
                </div>
            </div>
        </div>
    );
}
