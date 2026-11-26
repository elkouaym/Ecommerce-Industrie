import {Globe  , Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import { openCookieSettings } from "./CookieConsent";
import { BUSINESS } from "@/Pages/Legal/content";
// import { Link } from "react-router";


const Footer = () => {
    const { categories } = usePage().props;
    
    return (
        <footer>

            <div className="z-3 footer_top mx-h-[343px] w-full border-t border-b border-[#e1e3e5] mt-5 pt-[80px] pb-[60px]">
                <div className="lg:container mx-auto">

                    <div className="grid grid-cols-4">

                        <div>
                            {/* logo wrapper  */}
                            <div className="logo_wrapper mb-7">
                                <Link to='/' className="text-3xl text-black font-inter font-medium capitalize flex items-center gap-2"><Globe  size='2rem' color="blue" />F5C INDUSTRIE</Link>
                            </div>
                            <p className="text-base text-[#272343] font-inter font-normal mb-4 max-w-[350px]">
                            Chez F5C INDUSTRIE , nous ne nous contentons pas de vendre des matériaux industriels. Nous bâtissons des ponts entre technologie, qualité et performance. Avec une plateforme e-commerce intuitive, nous simplifions l'approvisionnement pour les professionnels exigeants.                                </p>
                            <div className="footer_social flex items-center gap-3">
                                <Link className="p-3 rounded-full border-[#007580] inline-block border-[1px]" href="#" aria-label="Facebook"><Facebook aria-hidden="true" size='1.5rem' color="#007580" /></Link>
                                <Link className="p-3 inline-block" href="#" aria-label="Twitter"><Twitter aria-hidden="true" size='1.5rem' color="#007580" /></Link>
                                <Link className="p-3 inline-block" href="#" aria-label="Instagram"><Instagram aria-hidden="true" size='1.5rem' color="#007580" /></Link>
                                <Link className="p-3 inline-block" href="#" aria-label="Youtube"><Youtube aria-hidden="true" size='1.5rem' color="#007580" /></Link>
                            </div>
                        </div>
                        <div className="footer_wrapper">
                            <h3 className="text-xl text-[#9a9caa] font-inter font-medium uppercase">category</h3>
                            <ul className="space-y-2 mt-4">
                            {categories.map((category) => (
                                    <li key={category.id}>
                                        <a
                                        className="text-base text-[#272343] font-inter font-normal capitalize"
                                        role="button"
                                        href="/products"
                                        >
                                        {category.name}
                                        </a>
                                    </li>
                            ))}
                            </ul>
                        </div>

                        <div className="footer_wrapper">
                            <h3 className="text-xl text-[#9a9caa] font-inter font-medium uppercase">support</h3>
                            <ul className="space-y-2 mt-4">
                                <li><Link href="/contact" className="text-base text-[#272343] font-inter font-normal">Aide & support</Link></li>
                                <li><Link href="/legal/terms" className="text-base text-[#272343] font-inter font-normal">Conditions générales</Link></li>
                                <li><Link href="/legal/privacy" className="text-base text-[#272343] font-inter font-normal">Politique de confidentialité</Link></li>
                                <li><Link href="/legal/refund" className="text-base text-[#272343] font-inter font-normal">Retours & remboursements</Link></li>
                                <li><Link href="/legal/cookies" className="text-base text-[#272343] font-inter font-normal">Politique de cookies</Link></li>
                                <li><Link href="/legal/legal" className="text-base text-[#272343] font-inter font-normal">Mentions légales</Link></li>
                                <li><button type="button" onClick={openCookieSettings} className="text-base text-[#272343] font-inter font-normal underline">Gérer les cookies</button></li>
                            </ul>
                        </div>

                        <div className="newsletter">
                            <h3 className="text-xl text-[#9a9caa] font-inter font-medium uppercase">newsletter</h3>
                            <form action="#" onSubmit={(e) => e.preventDefault()} className="max-w-[424px] w-full mt-4">
                                <div className="flex items-center gap-2">
                                    <label htmlFor="newsletter-email" className="sr-only">Votre e-mail</label>
                                    <input id="newsletter-email" type="email" required placeholder="Votre e-mail" className="max-w-[285px] w-full h-[46px] border-[#e1e3e5] border-[1px] rounded-lg pl-2" />
                                    <button type="submit" className="text-base text-white font-semibold w-[127px] h-[46px] bg-[#1d4ed8] rounded-lg cursor-pointer">S'inscrire</button>
                                </div>
                                <label className="flex items-start gap-2 mt-2 text-sm text-[#272343]">
                                    <input type="checkbox" required className="mt-1" />
                                    <span>J'accepte de recevoir la newsletter. Désinscription possible à tout moment via le lien présent dans chaque e-mail. <a href="/legal/privacy" className="underline">Confidentialité</a></span>
                                </label>
                            </form>
                        </div>
                    </div>



                </div>
            </div>
            


            <div className="w-full py-4 text-center text-sm text-[#4b5563]">
                © {new Date().getFullYear()} {BUSINESS.name} — {BUSINESS.address} — RC {BUSINESS.rc} — ICE {BUSINESS.ice} — {BUSINESS.email}
            </div>

            {/* <div className="footer_bottom w-full h-[75px] flex items-center justify-center ">
                <div className="lg:container mx-auto">
                    <div className="flex items-center justify-between">
                        <div>
                           <p className="text-base text-[#9a9caa] font-normal font-inter">@ 2025 Blogy- Designed & Develop <span className="text-[#272343]">Lifeonthecode</span></p> 
                        </div>
                        <div className="flex items-center gap-3.5">
                            <p className="flex items-center gap-2 text-[#9a9caa] text-xl">Bank Note <Banknote size='2rem' /></p>

                            <p className="flex items-center gap-2 text-[#9a9caa] text-xl">Credit Card <CreditCard size='2rem' /></p>
                        </div>
                    </div>
                </div>
            </div> */}

        </footer >
    );
};

export default Footer;