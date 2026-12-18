
<template>
    <div
        class="inline-flex items-center gap-1.5 sm:gap-2 select-none"
        role="group"
        aria-label="Idioma / Language"
    >
        <NuxtLink
            v-for="l in locales"
            :key="l.code"
            :to="switchLocalePath(l.code)"
            :title="labelMap[l.code] ?? l.code.toUpperCase()"
            :aria-label="labelMap[l.code] ?? l.code.toUpperCase()"
            :aria-current="locale === l.code ? 'page' : undefined"
            class="inline-flex items-center justify-center gap-1.5 sm:gap-2 !px-2 sm:!px-3 !py-1.5 sm:!py-2 !rounded-none !font-bold tracking-[1px] !text-[10px] sm:!text-xs !border-2 !border-black min-w-[58px] sm:min-w-[76px] !transition-[transform,box-shadow,background-color] !duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            :class="
                locale === l.code
                    ? '!bg-yellow-400 !text-black !translate-x-[-2px] !translate-y-[-2px] !shadow-[3px_3px_0_#000] sm:!translate-x-[-3px] sm:!translate-y-[-3px] sm:!shadow-[4px_4px_0_#000]'
                    : '!bg-white !text-black sm:hover:!translate-x-[-3px] sm:hover:!translate-y-[-3px] sm:hover:!shadow-[4px_4px_0_#000]'
            "
        >
            <Icon
                :name="l.code === 'pt' ? 'circle-flags:br' : 'circle-flags:us'"
                class="!w-4 !h-4 sm:!w-5 sm:!h-5 shrink-0"
                aria-hidden="true"
            />

            <span>{{ l.code.toUpperCase() }}</span>
        </NuxtLink>
    </div>
</template>

<script setup lang="ts">
const labelMap: Record<string, string> = {
    pt: "Português (BR)",
    en: "English (US)",
};

const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();
</script>
