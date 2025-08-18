import {defaultCache} from "@serwist/next/worker";
import type {PrecacheEntry, SerwistGlobalConfig} from "serwist";
import {CacheFirst, NetworkFirst, Serwist, StaleWhileRevalidate, RuntimeCaching} from "serwist";

// This declares the value of `injectionPoint` to TypeScript.
// `injectionPoint` is the string that will be replaced by the
// actual precache manifest. By default, this string is set to
// `"self.__SW_MANIFEST"`.
declare global {
    interface WorkerGlobalScope extends SerwistGlobalConfig {
        __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
    }
}

declare const self: WorkerGlobalScope;

// Custom runtime caching
const customCache: RuntimeCaching[]  = [
    {
        matcher: /^https:\/\/api\.example\.com\/.*$/,
        handler: new NetworkFirst({
            cacheName: "api-cache",
            networkTimeoutSeconds: 10,
        }),
    },
    {
        matcher: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
        handler: new CacheFirst({
            cacheName: "images-cache",
        }),
    },
    {
        matcher: /\.(?:js|css)$/,
        handler: new StaleWhileRevalidate({
            cacheName: "static-resources",
        }),
    },
];

const serwist = new Serwist({
    precacheEntries: self.__SW_MANIFEST,
    skipWaiting: true,
    clientsClaim: true,
    navigationPreload: true,
    runtimeCaching: [...defaultCache, ...customCache],
    fallbacks: {
        entries: [
            {
                url: "/offline",
                matcher({request}) {
                    return request.destination === "document";
                },
            },
        ],
    },
});

serwist.addEventListeners();
