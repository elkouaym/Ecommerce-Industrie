import { useEffect } from "react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";
import { message } from "antd";
import img from "../../Assest/img/auth.jpg";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        terms: false,
    });

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();

        post(route("register"), {
            onSuccess: () => {
                message.success("Inscription réussie !");
            },
        });
    };

    return (
        <div className="h-screen flex">
            <Head title="Register" />

            <div className="flex flex-1 justify-center items-center h-full pt-12">
                <div className="my-auto w-full lg:w-[50%] flex-1 flex flex-col gap-16 justify-center h-full">
                    <div className="flex items-center justify-center">
                        <ApplicationLogo className="w-[300px] fill-current text-gray-500" />
                    </div>

                    <div className="flex justify-center flex-1 px-10 lg:px-0">
                        <form
                            onSubmit={submit}
                            className="lg:w-[70%] xl:w-[60%] 2xl:w-[50%] mx-auto px-5"
                        >
                            <div className="flex flex-col items-center gap-2 text-center mb-8">
                                <h1 className="text-2xl font-bold text-primary">
                                    Créez votre compte
                                </h1>
                                {/* <p className="text-balance text-sm ">
                                    Entrez vos informations pour créer un compte
                                </p> */}
                                <InputError message={errors.registerError} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="name" value="Nom" />
                                <TextInput
                                    id="name"
                                    name="name"
                                    value={data.name}
                                    className={`mt-1 block w-full ${errors.name ? "border-red-500" : ""}`}
                                    autoComplete="name"
                                    isFocused={true}
                                    onChange={(e) => setData("name", e.target.value)}
                                    required
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor="email" value="Email" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className={`mt-1 block w-full ${errors.email ? "border-red-500" : ""}`}
                                    autoComplete="username"
                                    onChange={(e) => setData("email", e.target.value)}
                                    required
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor="password" value="Mot de passe" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className={`mt-1 block w-full ${errors.password ? "border-red-500" : ""}`}
                                    autoComplete="new-password"
                                    onChange={(e) => setData("password", e.target.value)}
                                    required
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor="password_confirmation" value="Confirmer le mot de passe" />
                                <TextInput
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    className={`mt-1 block w-full ${errors.password_confirmation ? "border-red-500" : ""}`}
                                    autoComplete="new-password"
                                    onChange={(e) => setData("password_confirmation", e.target.value)}
                                    required
                                />
                                <InputError message={errors.password_confirmation} className="mt-2" />
                            </div>
                            <div className="mt-4">
                                <label htmlFor="terms" className="flex items-start gap-2 text-sm text-gray-900">
                                    <input
                                        id="terms"
                                        type="checkbox"
                                        name="terms"
                                        checked={data.terms}
                                        onChange={(e) => setData("terms", e.target.checked)}
                                        className="mt-1"
                                        required
                                    />
                                    <span>
                                        Je confirme avoir 18 ans ou plus et j'accepte les{" "}
                                        <a href="/legal/terms" target="_blank" className="underline">conditions générales</a>{" "}
                                        et la{" "}
                                        <a href="/legal/privacy" target="_blank" className="underline">politique de confidentialité</a>.
                                    </span>
                                </label>
                                <InputError message={errors.terms} className="mt-2" />
                            </div>
                            <div className="flex justify-between items-center mt-4 gap-2">
                                <Link
                                    href={route("login")}
                                    className="underline text-primary transition duration-150 ease-in-out hover:text-primary-600 focus:text-primary-600 active:text-primary-700"
                                >
                                    Déjà inscrit ?
                                </Link>
                            </div>
                            <div className="w-full mt-4">
                                <PrimaryButton
                                    className="w-full justify-center rounded bg-primary px-7 py-3 text-sm font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca] transition duration-150 ease-in-out hover:bg-primary-600 hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:bg-primary-600 focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:outline-none focus:ring-0 active:bg-primary-700 active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] dark:shadow-[0_4px_9px_-4px_rgba(59,113,202,0.5)] dark:hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)]"
                                    disabled={processing}
                                >
                                    {processing ? "Inscription en cours..." : "S'inscrire"}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div className="flex-1 hidden lg:block">
                <img src={img} alt="" className="w-full h-screen brightness-70" />
            </div>
        </div>
    );
}