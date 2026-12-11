<template>
    <router-view />
</template>
<script setup lang="ts">
import { ref, onMounted, provide } from 'vue';
import { Capacitor } from '@capacitor/core';
import { JeepSqlite } from 'jeep-sqlite/dist/components/jeep-sqlite';
import capConfig from '../src-capacitor/capacitor.config.json';

import { createDirectory, getFolderContents } from 'src/hooks/core';

import { useChecklistStore } from 'stores/checklist';
import { useChecklistRemoteStore } from 'stores/checklist-remote';
import { useDatabaseStore } from 'stores/database';

const portalBaseUrl = capConfig.portalBaseUrl;

const checklistStore = useChecklistStore();
const checklistRemoteStore = useChecklistRemoteStore();
const databaseStore = useDatabaseStore();

const appInitialized = ref(false);
const appPlatform = Capacitor.getPlatform();

async function getRootDirectoryExists(): Promise<boolean> {
    let exists = false;
    const dataDirContents = await getFolderContents('');
    if(dataDirContents.files.length > 0){
        const rootDirObj = dataDirContents.files.find(obj => obj['name'] === 'mobile-checklist' && obj['type'] === 'directory');
        if(rootDirObj){
            exists = true;
        }
    }
    return exists;
}

async function getSubDirectoryExists(directoryName: string): Promise<boolean> {
    let exists = false;
    const rootDirContents = await getFolderContents('mobile-checklist');
    if(rootDirContents.files.length > 0){
        const rootDirObj = rootDirContents.files.find(obj => obj['name'] === directoryName && obj['type'] === 'directory');
        if(rootDirObj){
            exists = true;
        }
    }
    return exists;
}

async function initializeApp(platform: string, databaseReset: boolean = false): Promise<boolean> {
    let initialized = false;
    databaseStore.setRuntimeEnvironment(platform);
    if(platform === 'web' && !databaseReset){
        await setJeepSQLiteElement();
        await databaseStore.initWebStore();
    }
    const rootValidated = await validateRootDirectory();
    if(rootValidated){
        const subDirectoriesValidated = await validateSubDirectories();
        if(subDirectoriesValidated){
            initialized = await databaseStore.initializeDatabase(databaseReset);
        }
    }
    return initialized;
}

async function setJeepSQLiteElement(): Promise<void> {
    customElements.define('jeep-sqlite', JeepSqlite);
    const jeepEl = document.createElement('jeep-sqlite');
    document.body.appendChild(jeepEl);
    customElements.whenDefined('jeep-sqlite')
    .then(() => {
        return;
    });
}

async function validateRootDirectory(): Promise<boolean> {
    let validated = await getRootDirectoryExists();
    if(!validated){
        await createDirectory('mobile-checklist');
        validated = await getRootDirectoryExists();
    }
    return validated;
}

async function validateSubDirectories(): Promise<boolean> {
    let validated = await getSubDirectoryExists('database');
    if(!validated){
        await createDirectory('mobile-checklist/database');
        validated = await getSubDirectoryExists('database');
    }
    if(validated){
        validated = await getSubDirectoryExists('images');
        if(!validated){
            await createDirectory('mobile-checklist/images');
            validated = await getSubDirectoryExists('images');
        }
    }
    return validated;
}

provide('initializeApp', initializeApp);

onMounted(async () => {
    appInitialized.value = await initializeApp(appPlatform);
    checklistRemoteStore.setApiBaseUrl(portalBaseUrl);
    checklistRemoteStore.setChecklistArr();
    await checklistStore.setChecklistArr();
});
</script>
