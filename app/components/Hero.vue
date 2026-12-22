<template>
    <section
        id="hero"
        class="relative min-h-[100svh] !px-4 sm:!px-6 !py-5 sm:!py-8 overflow-hidden text-white text-center flex flex-col"
    >
        <NuxtImg
            src="/imgs/hero.jpg"
            alt=""
            class="absolute inset-0 w-full h-full object-cover object-center"
            preload
            fetchpriority="high"
            sizes="sm:100vw xl:1920px"
            quality="70"
            format="webp"
        />

        <div class="absolute inset-0 bg-black/65 z-0" />

        <div class="absolute z-20 right-3 top-3 sm:right-[5%] sm:top-[5%]">
            <LanguageSwitcher />
        </div>

        <div
            class="hero-content relative z-10 flex flex-1 flex-col items-center justify-center pt-14 sm:pt-0"
        >
            <NuxtImg
                src="/imgs/js.png"
                alt="JavaScript"
                width="160"
                format="webp"
                class="absolute z-10 pointer-events-none w-[clamp(50px,6vw,80px)] left-[5%] top-[5%] rotate-[-20deg] [filter:drop-shadow(0_0_10px_rgba(247,223,30,0.5))] animate-[float_3s_ease-in-out_infinite] max-sm:opacity-40"
            />

            <NuxtImg
                src="/imgs/code.png"
                alt="Code"
                width="160"
                format="webp"
                class="absolute z-10 pointer-events-none w-[clamp(50px,6vw,80px)] right-[8%] max-sm:right-[-5%] bottom-[10%] [filter:drop-shadow(0_0_10px_rgba(255,255,255,0.5))] animate-[pulseScale_2.5s_ease-in-out_infinite] max-sm:opacity-40"
            />

            <div
                class="hero-badge !mb-[clamp(0.75rem,3vh,3rem)] bg-yellow-400 text-black !px-4 !py-[0.4rem] !font-bold rotate-[-5deg]"
            >
                {{ t("hero.badge") }}
            </div>

            <h1 class="leading-none">
                <span class="block text-[clamp(2rem,9vw,6rem)] font-black"
                    >Guilherme</span
                >

                <span
                    class="block text-[clamp(2rem,9vw,6rem)] font-black text-[#ff3b3b]"
                    >Augusto</span
                >
            </h1>

            <i18n-t
                keypath="hero.tagline"
                tag="p"
                class="hero-tagline !mt-[clamp(0.75rem,2.5vh,1.5rem)] !px-3 !py-2 !border-2 !border-white bg-black/70 tracking-[1px] sm:tracking-[2px] max-w-[600px] w-full text-[clamp(0.8rem,3.5vw,1rem)] leading-tight rotate-[-1deg]"
            >
                <template #atraves>
                    <span class="text-green-500 font-bold">{{
                        t("hero.taglineThrough")
                    }}</span>
                </template>
                <template #codigo>
                    <span class="text-blue-500 font-bold">{{
                        t("hero.taglineCode")
                    }}</span>
                </template>
            </i18n-t>
            <div
                class="hero-nav !mt-[clamp(1rem,3vh,3rem)] !mb-[clamp(0.75rem,2.5vh,30px)] flex flex-wrap justify-center items-center gap-[clamp(0.5rem,1.5vh,1rem)] max-w-[900px] max-sm:flex-col max-sm:items-center w-full"
            >
                <UButton
                    size="md"
                    class="!px-5 !py-[clamp(0.55rem,1.5vh,0.9rem)] min-w-[180px] !rounded-none !font-bold tracking-[1px] !justify-center !border-2 !border-black min-w-[180px] !bg-orange-500 !text-black hover:!translate-x-[-3px] hover:!translate-y-[-3px] hover:!shadow-[4px_4px_0_#000] !transition-[transform,box-shadow] !duration-150"
                    @click="scrollTo('projects')"
                >
                    {{ t("hero.nav.projects") }}
                </UButton>

                <UButton
                    size="md"
                    class="!px-5 !py-[clamp(0.55rem,1.5vh,0.9rem)] min-w-[180px] !rounded-none !font-bold tracking-[1px] !justify-center !border-2 !border-black min-w-[180px] !bg-white !text-black hover:!translate-x-[-3px] hover:!translate-y-[-3px] hover:!shadow-[4px_4px_0_#000] !transition-[transform,box-shadow] !duration-150"
                    @click="scrollTo('about')"
                >
                    {{ t("hero.nav.about") }}
                </UButton>

                <UButton
                    size="md"
                    class="!px-5 !py-[clamp(0.55rem,1.5vh,0.9rem)] min-w-[180px] !rounded-none !font-bold tracking-[1px] !justify-center !border-2 !border-black min-w-[180px] !bg-yellow-400 !text-black hover:!translate-x-[-3px] hover:!translate-y-[-3px] hover:!shadow-[4px_4px_0_#000] !transition-[transform,box-shadow] !duration-150"
                    @click="scrollTo('skills')"
                >
                    {{ t("hero.nav.skills") }}
                </UButton>

                <UButton
                    size="md"
                    trailing-icon="i-lucide-download"
                    class="!px-5 !py-[clamp(0.55rem,1.5vh,0.9rem)] min-w-[180px] !rounded-none !font-bold tracking-[1px] !justify-center !border-2 !border-black min-w-[180px] !bg-blue-500 !text-black hover:!translate-x-[-3px] hover:!translate-y-[-3px] hover:!shadow-[4px_4px_0_#000] !transition-[transform,box-shadow] !duration-150"
                    @click="downloadCv"
                >
                    {{ t("hero.nav.cv") }}
                </UButton>
            </div>
        </div>

        <div
            @click="scrollTo('footer')"
            class="absolute bottom-5 right-5 md:bottom-10 md:right-10 w-10 h-10 rounded-full bg-green-500 text-black flex items-center justify-center cursor-pointer transition-transform duration-200 hover:-translate-y-1 z-20 shadow-lg"
        >
            <Icon name="uil:arrow-down" size="22px" />
        </div>
    </section>
</template>

<script setup lang="ts">
import { useScrollTo } from "~/composables/useScrollTo";

const { t, locale } = useI18n();

const { scrollTo } = useScrollTo();

const downloadCv = () => {
    const url =
        locale.value === "en"
            ? "/cv/en/Guilherme-augusto.pdf"
            : "/cv/Guilherme-augusto.pdf";
    const a = document.createElement("a");
    a.href = url;
    a.download = "Guilherme-augusto.pdf";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
};
</script>

<style>
@media (max-width: 480px) and (max-height: 700px) {
    #hero {
        padding-top: 1rem;
        padding-bottom: 1rem;
    }

    #hero .hero-content {
        padding-top: 3.5rem;
    }

    #hero .hero-badge {
        margin-bottom: 0.65rem !important;
        padding-block: 0.3rem !important;
    }

    #hero h1 span {
        font-size: clamp(1.9rem, 8.5vw, 2.5rem);
    }

    #hero .hero-tagline {
        margin-top: 0.75rem !important;
        padding: 0.4rem 0.65rem !important;
        font-size: 0.8rem;
        letter-spacing: 1px;
    }

    #hero .hero-nav {
        margin-top: 1rem !important;
        margin-bottom: 0.5rem !important;
        gap: 0.5rem !important;
    }

    #hero .hero-nav > * {
        padding-top: 0.5rem !important;
        padding-bottom: 0.5rem !important;
    }
}

@keyframes float {
    0%,
    100% {
        transform: translateY(0) rotate(-20deg);
    }
    50% {
        transform: translateY(-15px) rotate(-20deg);
    }
}

@keyframes pulseScale {
    0%,
    100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.15);
    }
}
</style>
