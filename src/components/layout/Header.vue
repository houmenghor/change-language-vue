<template>
    <main>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Demo Language</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <a class="nav-link active" aria-current="page" href="#">{{ $t('header.home') }}</a>

                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">{{ $t('header.product') }}</a>
                        </li>
                    </ul>
                    <form class="d-flex" role="search">
                        <input class="form-control me-2" type="search" :placeholder="$t('header.search')" aria-label="Search" />



                        <button class="btn btn-outline-success" type="submit">{{ $t('header.search') }}</button>

                    </form>
                    <div class="dropdown ms-2">

                        <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            {{ locale === 'kh' ? 'ភាសាខ្មែរ' : 'English' }}
                        </button>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#" @click="changeLang('kh')">Khmer</a></li>
                            <li><a class="dropdown-item" href="#" @click="changeLang('en')">English</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    </main>
</template>
<script setup>
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const changeLang = (lang) => {
    localStorage.setItem('lang', lang)
    locale.value = lang

}
</script>