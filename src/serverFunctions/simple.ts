// src/serverFunctions/simple.ts

import { createServerFn } from "@tanstack/react-start";

export const simple = createServerFn()
    .handler(async () => {
        return Math.random();
    });
