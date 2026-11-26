import { Head, Link } from "@inertiajs/react";
import { PAGES, BUSINESS } from "./content";

export default function Show({ page }) {
    const content = PAGES[page];

    return (
        <main className="max-w-3xl mx-auto px-6 py-12 text-[#272343]">
            <Head title={content.title} />
            <Link href="/" className="underline text-blue-800">← Retour à l'accueil</Link>
            <h1 className="text-3xl font-bold mt-6 mb-2">{content.title}</h1>
            <p className="text-sm text-gray-700 mb-8">Dernière mise à jour : {BUSINESS.updated}</p>
            {content.sections.map(([heading, text]) => (
                <section key={heading} className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">{heading}</h2>
                    <p className="leading-relaxed">{text}</p>
                </section>
            ))}
        </main>
    );
}
