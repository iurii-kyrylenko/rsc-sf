// src/routes/with-sf.tsx

import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { simple } from "~/serverFunctions/simple";

export const Route = createFileRoute("/with-sf")({
    component: RouteComponent,
})

function RouteComponent() {
    const serverFunction = useServerFn(simple);
    const [value, seValue] = useState<number | null>(null);

    return (
        <div className="p-2 flex-col flex gap-4">
            WITH SERVER FUNCTION
            <button
                className="p-2 w-fit border-2 rounded-lg bg-blue-400 hover:bg-blue-300"
                onClick={async () => {
                    const value = await serverFunction();
                    seValue(value);
                }}
            >
                Click me
            </button>
            {value}
        </div>
    );
}
